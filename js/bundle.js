(()=>{var vp=Object.defineProperty;var yp=(i,e)=>()=>(i&&(e=i(i=0)),e);var _p=(i,e)=>{for(var t in e)vp(i,t,{get:e[t],enumerable:!0})};var Bd={};_p(Bd,{AsyncCompress:()=>Ym,AsyncDecompress:()=>$m,AsyncDeflate:()=>Ed,AsyncGunzip:()=>Ad,AsyncGzip:()=>Ym,AsyncInflate:()=>bc,AsyncUnzipInflate:()=>cg,AsyncUnzlib:()=>Cd,AsyncZipDeflate:()=>rg,AsyncZlib:()=>Jm,Compress:()=>lc,DecodeUTF8:()=>tg,Decompress:()=>dc,Deflate:()=>Jt,EncodeUTF8:()=>ng,FlateErrorCode:()=>jm,Gunzip:()=>Va,Gzip:()=>lc,Inflate:()=>Dt,Unzip:()=>hg,UnzipInflate:()=>lg,UnzipPassThrough:()=>Fd,Unzlib:()=>Xa,Zip:()=>sg,ZipDeflate:()=>ig,ZipPassThrough:()=>ss,Zlib:()=>hc,compress:()=>Zm,compressSync:()=>cc,decompress:()=>Qm,decompressSync:()=>eg,deflate:()=>Td,deflateSync:()=>cs,gunzip:()=>Rd,gunzipSync:()=>Wa,gzip:()=>Zm,gzipSync:()=>cc,inflate:()=>Sc,inflateSync:()=>gr,strFromU8:()=>Ec,strToU8:()=>Zn,unzip:()=>ug,unzipSync:()=>dg,unzlib:()=>Pd,unzlibSync:()=>ja,zip:()=>ag,zipSync:()=>og,zlib:()=>Km,zlibSync:()=>uc});function Si(i,e){return typeof i=="function"&&(e=i,i={}),this.ondata=e,i}function Td(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),fr(i,e,[pr],function(n){return Jn(cs(n.data[0],n.data[1]))},0,t)}function cs(i,e){return bi(i,e||{},0,0)}function Sc(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),fr(i,e,[dr],function(n){return Jn(gr(n.data[0],gc(n.data[1])))},1,t)}function gr(i,e){return os(i,{i:2},e&&e.out,e&&e.dictionary)}function Zm(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),fr(i,e,[pr,xd,function(){return[cc]}],function(n){return Jn(cc(n.data[0],n.data[1]))},2,t)}function cc(i,e){e||(e={});var t=ur(),n=i.length;t.p(i);var r=bi(i,e,_c(e),8),s=r.length;return vc(r,e),He(r,s-8,t.d()),He(r,s-4,n),r}function Rd(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),fr(i,e,[dr,Md,function(){return[Wa]}],function(n){return Jn(Wa(n.data[0],n.data[1]))},3,t)}function Wa(i,e){var t=yc(i);return t+8>i.length&&ye(6,"invalid gzip data"),os(i.subarray(t,-8),{i:2},e&&e.out||new Te(wd(i)),e&&e.dictionary)}function Km(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),fr(i,e,[pr,bd,function(){return[uc]}],function(n){return Jn(uc(n.data[0],n.data[1]))},4,t)}function uc(i,e){e||(e={});var t=Ya();t.p(i);var n=bi(i,e,e.dictionary?6:2,4);return xc(n,e),He(n,n.length-4,t.d()),n}function Pd(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),fr(i,e,[dr,Sd,function(){return[ja]}],function(n){return Jn(ja(n.data[0],gc(n.data[1])))},5,t)}function ja(i,e){return os(i.subarray(Mc(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}function Qm(i,e,t){return t||(t=e,e={}),typeof t!="function"&&ye(7),i[0]==31&&i[1]==139&&i[2]==8?Rd(i,e,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?Sc(i,e,t):Pd(i,e,t)}function eg(i,e){return i[0]==31&&i[1]==139&&i[2]==8?Wa(i,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?gr(i,e):ja(i,e)}function Zn(i,e){if(e){for(var t=new Te(i.length),n=0;n<i.length;++n)t[n]=i.charCodeAt(n);return t}if(ad)return ad.encode(i);for(var r=i.length,s=new Te(i.length+(i.length>>1)),a=0,o=function(h){s[a++]=h},n=0;n<r;++n){if(a+5>s.length){var c=new Te(a+8+(r-n<<1));c.set(s),s=c}var l=i.charCodeAt(n);l<128||e?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|i.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return Zt(s,0,a)}function Ec(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(pc)return pc.decode(i);var r=Id(i),s=r.s,t=r.r;return t.length&&ye(8),s}}function ag(i,e,t){t||(t=e,e={}),typeof t!="function"&&ye(7);var n={};wc(i,"",n,e);var r=Object.keys(n),s=r.length,a=0,o=0,c=s,l=new Array(s),h=[],u=function(){for(var f=0;f<h.length;++f)h[f]()},d=function(f,_){qa(function(){t(f,_)})};qa(function(){d=t});var p=function(){var f=new Te(o+22),_=a,g=o-a;o=0;for(var v=0;v<c;++v){var x=l[v];try{var E=x.c.length;or(f,o,x,x.f,x.u,E);var M=30+x.f.length+Yn(x.extra),w=o+M;f.set(x.c,w),or(f,a,x,x.f,x.u,E,o,x.m),a+=16+M+(x.m?x.m.length:0),o=w+E}catch(L){return d(L,null)}}Tc(f,a,l.length,g,_),d(null,f)};s||p();for(var m=function(f){var _=r[f],g=n[_],v=g[0],x=g[1],E=ur(),M=v.length;E.p(v);var w=Zn(_),L=w.length,P=x.comment,U=P&&Zn(P),k=U&&U.length,R=Yn(x.extra),z=x.level==0?0:8,H=function(Q,oe){if(Q)u(),d(Q,null);else{var V=oe.length;l[f]=ls(x,{size:M,crc:E.d(),c:oe,f:w,m:U,u:L!=_.length||U&&P.length!=k,compression:z}),a+=30+L+R+V,o+=76+2*(L+R)+(k||0)+V,--s||p()}};if(L>65535&&H(ye(11,0,1),null),!z)H(null,v);else if(M<16e4)try{H(null,cs(v,x))}catch(Q){H(Q,null)}else h.push(Td(v,x,H))},y=0;y<c;++y)m(y);return u}function og(i,e){e||(e={});var t={},n=[];wc(i,"",t,e);var r=0,s=0;for(var a in t){var o=t[a],c=o[0],l=o[1],h=l.level==0?0:8,u=Zn(a),d=u.length,p=l.comment,m=p&&Zn(p),y=m&&m.length,f=Yn(l.extra);d>65535&&ye(11);var _=h?cs(c,l):c,g=_.length,v=ur();v.p(c),n.push(ls(l,{size:c.length,crc:v.d(),c:_,f:u,m,u:d!=a.length||m&&p.length!=y,o:r,compression:h})),r+=30+d+f+g,s+=76+2*(d+f)+(y||0)+g}for(var x=new Te(s+22),E=r,M=s-r,w=0;w<n.length;++w){var u=n[w];or(x,u.o,u,u.f,u.u,u.c.length);var L=30+u.f.length+Yn(u.extra);x.set(u.c,u.o+L),or(x,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+L+(u.m?u.m.length:0)}return Tc(x,r,n.length,M,E),x}function ug(i,e,t){t||(t=e,e={}),typeof t!="function"&&ye(7);var n=[],r=function(){for(var f=0;f<n.length;++f)n[f]()},s={},a=function(f,_){qa(function(){t(f,_)})};qa(function(){a=t});for(var o=i.length-22;it(i,o)!=101010256;--o)if(!o||i.length-o>65558)return a(ye(13,0,1),null),r;var c=At(i,o+8);if(c){var l=c,h=it(i,o+16),u=h==4294967295||l==65535;if(u){var d=it(i,o-12);u=it(i,d)==101075792,u&&(l=c=it(i,d+32),h=it(i,d+48))}for(var p=e&&e.filter,m=function(f){var _=Nd(i,h,u),g=_[0],v=_[1],x=_[2],E=_[3],M=_[4],w=_[5],L=Dd(i,w);h=M;var P=function(k,R){k?(r(),a(k,null)):(R&&(s[E]=R),--c||a(null,s))};if(!p||p({name:E,size:v,originalSize:x,compression:g}))if(!g)P(null,Zt(i,L,L+v));else if(g==8){var U=i.subarray(L,L+v);if(x<524288||v>.8*x)try{P(null,gr(U,{out:new Te(x)}))}catch(k){P(k,null)}else n.push(Sc(U,{size:x},P))}else P(ye(14,"unknown compression type "+g,1),null);else P(null,null)},y=0;y<l;++y)m(y)}else a(null,{});return r}function dg(i,e){for(var t={},n=i.length-22;it(i,n)!=101010256;--n)(!n||i.length-n>65558)&&ye(13);var r=At(i,n+8);if(!r)return{};var s=it(i,n+16),a=s==4294967295||r==65535;if(a){var o=it(i,n-12);a=it(i,o)==101075792,a&&(r=it(i,o+32),s=it(i,o+48))}for(var c=e&&e.filter,l=0;l<r;++l){var h=Nd(i,s,a),u=h[0],d=h[1],p=h[2],m=h[3],y=h[4],f=h[5],_=Dd(i,f);s=y,(!c||c({name:m,size:d,originalSize:p,compression:u}))&&(u?u==8?t[m]=gr(i.subarray(_,_+d),{out:new Te(p)}):ye(14,"unknown compression type "+u):t[m]=Zt(i,_,_+d))}return t}var rd,Xm,Te,Rt,as,lr,cr,is,od,ld,fc,Ha,cd,hd,sc,rs,Un,Ge,Yt,Dn,Ge,Ge,Ge,Ge,ar,Ge,ud,dd,pd,fd,Ba,qt,za,hr,Zt,jm,md,ye,os,vn,rr,ka,Ga,ac,sr,mc,oc,gd,qn,vd,yd,ur,Ya,bi,ls,sd,Fa,qm,_d,dr,pr,xd,Md,bd,Sd,Jn,gc,fr,Kt,mr,At,it,rc,He,vc,yc,wd,_c,xc,Mc,Jt,Ed,Dt,bc,lc,Ym,Va,Ad,hc,Jm,Xa,Cd,dc,$m,wc,ad,pc,Ld,Id,tg,ng,Ud,Dd,Nd,Od,Yn,or,Tc,ss,ig,rg,sg,Fd,lg,cg,hg,qa,zd=yp(()=>{rd={},Xm=function(i,e,t,n,r){var s=new Worker(rd[e]||(rd[e]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(a){var o=a.data,c=o.$e$;if(c){var l=new Error(c[0]);l.code=c[1],l.stack=c[2],r(l,null)}else r(null,o)},s.postMessage(t,n),s},Te=Uint8Array,Rt=Uint16Array,as=Int32Array,lr=new Te([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cr=new Te([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),is=new Te([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),od=function(i,e){for(var t=new Rt(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new as(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},ld=od(lr,2),fc=ld.b,Ha=ld.r;fc[28]=258,Ha[258]=28;cd=od(cr,0),hd=cd.b,sc=cd.r,rs=new Rt(32768);for(Ge=0;Ge<32768;++Ge)Un=(Ge&43690)>>1|(Ge&21845)<<1,Un=(Un&52428)>>2|(Un&13107)<<2,Un=(Un&61680)>>4|(Un&3855)<<4,rs[Ge]=((Un&65280)>>8|(Un&255)<<8)>>1;Yt=function(i,e,t){for(var n=i.length,r=0,s=new Rt(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Rt(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Rt(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],h=e-i[r],u=a[i[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[rs[u]>>c]=l}else for(o=new Rt(n),r=0;r<n;++r)i[r]&&(o[r]=rs[a[i[r]-1]++]>>15-i[r]);return o},Dn=new Te(288);for(Ge=0;Ge<144;++Ge)Dn[Ge]=8;for(Ge=144;Ge<256;++Ge)Dn[Ge]=9;for(Ge=256;Ge<280;++Ge)Dn[Ge]=7;for(Ge=280;Ge<288;++Ge)Dn[Ge]=8;ar=new Te(32);for(Ge=0;Ge<32;++Ge)ar[Ge]=5;ud=Yt(Dn,9,0),dd=Yt(Dn,9,1),pd=Yt(ar,5,0),fd=Yt(ar,5,1),Ba=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},qt=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},za=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},hr=function(i){return(i+7)/8|0},Zt=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Te(i.subarray(e,t))},jm={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14},md=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ye=function(i,e,t){var n=new Error(e||md[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ye),!t)throw n;return n},os=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Te(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Te(r*3));var l=function(B){var $=t.length;if(B>$){var ee=new Te(Math.max($*2,B));ee.set(t),t=ee}},h=e.f||0,u=e.p||0,d=e.b||0,p=e.l,m=e.d,y=e.m,f=e.n,_=r*8;do{if(!p){h=qt(i,u,1);var g=qt(i,u+1,3);if(u+=3,g)if(g==1)p=dd,m=fd,y=9,f=5;else if(g==2){var M=qt(i,u,31)+257,w=qt(i,u+10,15)+4,L=M+qt(i,u+5,31)+1;u+=14;for(var P=new Te(L),U=new Te(19),k=0;k<w;++k)U[is[k]]=qt(i,u+k*3,7);u+=w*3;for(var R=Ba(U),z=(1<<R)-1,H=Yt(U,R,1),k=0;k<L;){var Q=H[qt(i,u,z)];u+=Q&15;var v=Q>>4;if(v<16)P[k++]=v;else{var oe=0,V=0;for(v==16?(V=3+qt(i,u,3),u+=2,oe=P[k-1]):v==17?(V=3+qt(i,u,7),u+=3):v==18&&(V=11+qt(i,u,127),u+=7);V--;)P[k++]=oe}}var j=P.subarray(0,M),K=P.subarray(M);y=Ba(j),f=Ba(K),p=Yt(j,y,1),m=Yt(K,f,1)}else ye(1);else{var v=hr(u)+4,x=i[v-4]|i[v-3]<<8,E=v+x;if(E>r){c&&ye(0);break}o&&l(d+x),t.set(i.subarray(v,E),d),e.b=d+=x,e.p=u=E*8,e.f=h;continue}if(u>_){c&&ye(0);break}}o&&l(d+131072);for(var G=(1<<y)-1,Z=(1<<f)-1,ce=u;;ce=u){var oe=p[za(i,u)&G],T=oe>>4;if(u+=oe&15,u>_){c&&ye(0);break}if(oe||ye(2),T<256)t[d++]=T;else if(T==256){ce=u,p=null;break}else{var b=T-254;if(T>264){var k=T-257,D=lr[k];b=qt(i,u,(1<<D)-1)+fc[k],u+=D}var W=m[za(i,u)&Z],I=W>>4;W||ye(3),u+=W&15;var K=hd[I];if(I>3){var D=cr[I];K+=za(i,u)&(1<<D)-1,u+=D}if(u>_){c&&ye(0);break}o&&l(d+131072);var X=d+b;if(d<K){var N=s-K,O=Math.min(K,X);for(N+d<0&&ye(3);d<O;++d)t[d]=n[N+d]}for(;d<X;++d)t[d]=t[d-K]}}e.l=p,e.p=ce,e.b=d,e.f=h,p&&(h=1,e.m=y,e.d=m,e.n=f)}while(!h);return d!=t.length&&a?Zt(t,0,d):t.subarray(0,d)},vn=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},rr=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},ka=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(!r)return{t:qn,l:0};if(r==1){var a=new Te(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(E,M){return E.f-M.f}),t.push({s:-1,f:25001});var o=t[0],c=t[1],l=0,h=1,u=2;for(t[0]={s:-1,f:o.f+c.f,l:o,r:c};h!=r-1;)o=t[t[l].f<t[u].f?l++:u++],c=t[l!=h&&t[l].f<t[u].f?l++:u++],t[h++]={s:-1,f:o.f+c.f,l:o,r:c};for(var d=s[0].s,n=1;n<r;++n)s[n].s>d&&(d=s[n].s);var p=new Rt(d+1),m=Ga(t[h-1],p,0);if(m>e){var n=0,y=0,f=m-e,_=1<<f;for(s.sort(function(M,w){return p[w.s]-p[M.s]||M.f-w.f});n<r;++n){var g=s[n].s;if(p[g]>e)y+=_-(1<<m-p[g]),p[g]=e;else break}for(y>>=f;y>0;){var v=s[n].s;p[v]<e?y-=1<<e-p[v]++-1:++n}for(;n>=0&&y;--n){var x=s[n].s;p[x]==e&&(--p[x],++y)}m=e}return{t:new Te(p),l:m}},Ga=function(i,e,t){return i.s==-1?Math.max(Ga(i.l,e,t+1),Ga(i.r,e,t+1)):e[i.s]=t},ac=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new Rt(++e),n=0,r=i[0],s=1,a=function(c){t[n++]=c},o=1;o<=e;++o)if(i[o]==r&&o!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=i[o]}return{c:t.subarray(0,n),n:e}},sr=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},mc=function(i,e,t){var n=t.length,r=hr(e+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},oc=function(i,e,t,n,r,s,a,o,c,l,h){vn(e,h++,t),++r[256];for(var u=ka(r,15),d=u.t,p=u.l,m=ka(s,15),y=m.t,f=m.l,_=ac(d),g=_.c,v=_.n,x=ac(y),E=x.c,M=x.n,w=new Rt(19),L=0;L<g.length;++L)++w[g[L]&31];for(var L=0;L<E.length;++L)++w[E[L]&31];for(var P=ka(w,7),U=P.t,k=P.l,R=19;R>4&&!U[is[R-1]];--R);var z=l+5<<3,H=sr(r,Dn)+sr(s,ar)+a,Q=sr(r,d)+sr(s,y)+a+14+3*R+sr(w,U)+2*w[16]+3*w[17]+7*w[18];if(c>=0&&z<=H&&z<=Q)return mc(e,h,i.subarray(c,c+l));var oe,V,j,K;if(vn(e,h,1+(Q<H)),h+=2,Q<H){oe=Yt(d,p,0),V=d,j=Yt(y,f,0),K=y;var G=Yt(U,k,0);vn(e,h,v-257),vn(e,h+5,M-1),vn(e,h+10,R-4),h+=14;for(var L=0;L<R;++L)vn(e,h+3*L,U[is[L]]);h+=3*R;for(var Z=[g,E],ce=0;ce<2;++ce)for(var T=Z[ce],L=0;L<T.length;++L){var b=T[L]&31;vn(e,h,G[b]),h+=U[b],b>15&&(vn(e,h,T[L]>>5&127),h+=T[L]>>12)}}else oe=ud,V=Dn,j=pd,K=ar;for(var L=0;L<o;++L){var D=n[L];if(D>255){var b=D>>18&31;rr(e,h,oe[b+257]),h+=V[b+257],b>7&&(vn(e,h,D>>23&31),h+=lr[b]);var W=D&31;rr(e,h,j[W]),h+=K[W],W>3&&(rr(e,h,D>>5&8191),h+=cr[W])}else rr(e,h,oe[D]),h+=V[D]}return rr(e,h,oe[256]),h+V[256]},gd=new as([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),qn=new Te(0),vd=function(i,e,t,n,r,s){var a=s.z||i.length,o=new Te(n+a+5*(1+Math.ceil(a/7e3))+r),c=o.subarray(n,o.length-r),l=s.l,h=(s.r||0)&7;if(e){h&&(c[0]=s.r>>3);for(var u=gd[e-1],d=u>>13,p=u&8191,m=(1<<t)-1,y=s.p||new Rt(32768),f=s.h||new Rt(m+1),_=Math.ceil(t/3),g=2*_,v=function(S){return(i[S]^i[S+1]<<_^i[S+2]<<g)&m},x=new as(25e3),E=new Rt(288),M=new Rt(32),w=0,L=0,P=s.i||0,U=0,k=s.w||0,R=0;P+2<a;++P){var z=v(P),H=P&32767,Q=f[z];if(y[H]=Q,f[z]=H,k<=P){var oe=a-P;if((w>7e3||U>24576)&&(oe>423||!l)){h=oc(i,c,0,x,E,M,L,U,R,P-R,h),U=w=L=0,R=P;for(var V=0;V<286;++V)E[V]=0;for(var V=0;V<30;++V)M[V]=0}var j=2,K=0,G=p,Z=H-Q&32767;if(oe>2&&z==v(P-Z))for(var ce=Math.min(d,oe)-1,T=Math.min(32767,P),b=Math.min(258,oe);Z<=T&&--G&&H!=Q;){if(i[P+j]==i[P+j-Z]){for(var D=0;D<b&&i[P+D]==i[P+D-Z];++D);if(D>j){if(j=D,K=Z,D>ce)break;for(var W=Math.min(Z,D-2),I=0,V=0;V<W;++V){var X=P-Z+V&32767,N=y[X],O=X-N&32767;O>I&&(I=O,Q=X)}}}H=Q,Q=y[H],Z+=H-Q&32767}if(K){x[U++]=268435456|Ha[j]<<18|sc[K];var B=Ha[j]&31,$=sc[K]&31;L+=lr[B]+cr[$],++E[257+B],++M[$],k=P+j,++w}else x[U++]=i[P],++E[i[P]]}}for(P=Math.max(P,k);P<a;++P)x[U++]=i[P],++E[i[P]];h=oc(i,c,l,x,E,M,L,U,R,P-R,h),l||(s.r=h&7|c[h/8|0]<<3,h-=7,s.h=f,s.p=y,s.i=P,s.w=k)}else{for(var P=s.w||0;P<a+l;P+=65535){var ee=P+65535;ee>=a&&(c[h/8|0]=l,ee=a),h=mc(c,h+1,i.subarray(P,ee))}s.i=a}return Zt(o,0,n+hr(h)+r)},yd=function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i}(),ur=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=yd[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}},Ya=function(){var i=1,e=0;return{p:function(t){for(var n=i,r=e,s=t.length|0,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)r+=n+=t[a];n=(n&65535)+15*(n>>16),r=(r&65535)+15*(r>>16)}i=n,e=r},d:function(){return i%=65521,e%=65521,(i&255)<<24|(i&65280)<<8|(e&255)<<8|e>>8}}},bi=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new Te(s.length+i.length);a.set(s),a.set(i,s.length),i=a,r.w=s.length}return vd(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},ls=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t},sd=function(i,e,t){for(var n=i(),r=i.toString(),s=r.slice(r.indexOf("[")+1,r.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],c=s[a];if(typeof o=="function"){e+=";"+c+"=";var l=o.toString();if(o.prototype)if(l.indexOf("[native code]")!=-1){var h=l.indexOf(" ",8)+1;e+=l.slice(h,l.indexOf("(",h))}else{e+=l;for(var u in o.prototype)e+=";"+c+".prototype."+u+"="+o.prototype[u].toString()}else e+=l}else t[c]=o}return e},Fa=[],qm=function(i){var e=[];for(var t in i)i[t].buffer&&e.push((i[t]=new i[t].constructor(i[t])).buffer);return e},_d=function(i,e,t,n){if(!Fa[t]){for(var r="",s={},a=i.length-1,o=0;o<a;++o)r=sd(i[o],r,s);Fa[t]={c:sd(i[a],r,s),e:s}}var c=ls({},Fa[t].e);return Xm(Fa[t].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",t,c,qm(c),n)},dr=function(){return[Te,Rt,as,lr,cr,is,fc,hd,dd,fd,rs,md,Yt,Ba,qt,za,hr,Zt,ye,os,gr,Jn,gc]},pr=function(){return[Te,Rt,as,lr,cr,is,Ha,sc,ud,Dn,pd,ar,rs,gd,qn,Yt,vn,rr,ka,Ga,ac,sr,mc,oc,hr,Zt,vd,bi,cs,Jn]},xd=function(){return[vc,_c,He,ur,yd]},Md=function(){return[yc,wd]},bd=function(){return[xc,He,Ya]},Sd=function(){return[Mc]},Jn=function(i){return postMessage(i,[i.buffer])},gc=function(i){return i&&{out:i.size&&new Te(i.size),dictionary:i.dictionary}},fr=function(i,e,t,n,r,s){var a=_d(t,n,r,function(o,c){a.terminate(),s(o,c)});return a.postMessage([i,e],e.consume?[i.buffer]:[]),function(){a.terminate()}},Kt=function(i){return i.ondata=function(e,t){return postMessage([e,t],[e.buffer])},function(e){e.data.length?(i.push(e.data[0],e.data[1]),postMessage([e.data[0].length])):i.flush()}},mr=function(i,e,t,n,r,s,a){var o,c=_d(i,n,r,function(l,h){l?(c.terminate(),e.ondata.call(e,l)):Array.isArray(h)?h.length==1?(e.queuedSize-=h[0],e.ondrain&&e.ondrain(h[0])):(h[1]&&c.terminate(),e.ondata.call(e,l,h[0],h[1])):a(h)});c.postMessage(t),e.queuedSize=0,e.push=function(l,h){e.ondata||ye(5),o&&e.ondata(ye(4,0,1),null,!!h),e.queuedSize+=l.length,c.postMessage([l,o=h],[l.buffer])},e.terminate=function(){c.terminate()},s&&(e.flush=function(){c.postMessage([])})},At=function(i,e){return i[e]|i[e+1]<<8},it=function(i,e){return(i[e]|i[e+1]<<8|i[e+2]<<16|i[e+3]<<24)>>>0},rc=function(i,e){return it(i,e)+it(i,e+4)*4294967296},He=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8},vc=function(i,e){var t=e.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=e.level<2?4:e.level==9?2:0,i[9]=3,e.mtime!=0&&He(i,4,Math.floor(new Date(e.mtime||Date.now())/1e3)),t){i[3]=8;for(var n=0;n<=t.length;++n)i[n+10]=t.charCodeAt(n)}},yc=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ye(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},wd=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0},_c=function(i){return 10+(i.filename?i.filename.length+1:0)},xc=function(i,e){var t=e.level,n=t==0?0:t<6?1:t==9?3:2;if(i[0]=120,i[1]=n<<6|(e.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,e.dictionary){var r=Ya();r.p(e.dictionary),He(i,2,r.d())}},Mc=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&ye(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&ye(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};Jt=function(){function i(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new Te(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return i.prototype.p=function(e,t){this.ondata(bi(e,this.o,0,0,this.s),t)},i.prototype.push=function(e,t){this.ondata||ye(5),this.s.l&&ye(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new Te(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},i.prototype.flush=function(){this.ondata||ye(5),this.s.l&&ye(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},i}(),Ed=function(){function i(e,t){mr([pr,function(){return[Kt,Jt]}],this,Si.call(this,e,t),function(n){var r=new Jt(n.data);onmessage=Kt(r)},6,1)}return i}();Dt=function(){function i(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Te(32768),this.p=new Te(0),n&&this.o.set(n)}return i.prototype.e=function(e){if(this.ondata||ye(5),this.d&&ye(4),!this.p.length)this.p=e;else if(e.length){var t=new Te(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},i.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,n=os(this.p,this.s,this.o);this.ondata(Zt(n,t,this.s.b),this.d),this.o=Zt(n,this.s.b-32768),this.s.b=this.o.length,this.p=Zt(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(e,t){this.e(e),this.c(t)},i}(),bc=function(){function i(e,t){mr([dr,function(){return[Kt,Dt]}],this,Si.call(this,e,t),function(n){var r=new Dt(n.data);onmessage=Kt(r)},7,0)}return i}();lc=function(){function i(e,t){this.c=ur(),this.l=0,this.v=1,Jt.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),this.l+=e.length,Jt.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=bi(e,this.o,this.v&&_c(this.o),t&&8,this.s);this.v&&(vc(n,this.o),this.v=0),t&&(He(n,n.length-8,this.c.d()),He(n,n.length-4,this.l)),this.ondata(n,t)},i.prototype.flush=function(){Jt.prototype.flush.call(this)},i}(),Ym=function(){function i(e,t){mr([pr,xd,function(){return[Kt,Jt,lc]}],this,Si.call(this,e,t),function(n){var r=new lc(n.data);onmessage=Kt(r)},8,1)}return i}();Va=function(){function i(e,t){this.v=1,this.r=0,Dt.call(this,e,t)}return i.prototype.push=function(e,t){if(Dt.prototype.e.call(this,e),this.r+=e.length,this.v){var n=this.p.subarray(this.v-1),r=n.length>3?yc(n):4;if(r>n.length){if(!t)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(r),this.v=0}Dt.prototype.c.call(this,t),this.s.f&&!this.s.l&&!t&&(this.v=hr(this.s.p)+9,this.s={i:0},this.o=new Te(0),this.push(new Te(0),t))},i}(),Ad=function(){function i(e,t){var n=this;mr([dr,Md,function(){return[Kt,Dt,Va]}],this,Si.call(this,e,t),function(r){var s=new Va(r.data);s.onmember=function(a){return postMessage(a)},onmessage=Kt(s)},9,0,function(r){return n.onmember&&n.onmember(r)})}return i}();hc=function(){function i(e,t){this.c=Ya(),this.v=1,Jt.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),Jt.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=bi(e,this.o,this.v&&(this.o.dictionary?6:2),t&&4,this.s);this.v&&(xc(n,this.o),this.v=0),t&&He(n,n.length-4,this.c.d()),this.ondata(n,t)},i.prototype.flush=function(){Jt.prototype.flush.call(this)},i}(),Jm=function(){function i(e,t){mr([pr,bd,function(){return[Kt,Jt,hc]}],this,Si.call(this,e,t),function(n){var r=new hc(n.data);onmessage=Kt(r)},10,1)}return i}();Xa=function(){function i(e,t){Dt.call(this,e,t),this.v=e&&e.dictionary?2:1}return i.prototype.push=function(e,t){if(Dt.prototype.e.call(this,e),this.v){if(this.p.length<6&&!t)return;this.p=this.p.subarray(Mc(this.p,this.v-1)),this.v=0}t&&(this.p.length<4&&ye(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Dt.prototype.c.call(this,t)},i}(),Cd=function(){function i(e,t){mr([dr,Sd,function(){return[Kt,Dt,Xa]}],this,Si.call(this,e,t),function(n){var r=new Xa(n.data);onmessage=Kt(r)},11,0)}return i}();dc=function(){function i(e,t){this.o=Si.call(this,e,t)||{},this.G=Va,this.I=Dt,this.Z=Xa}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n){e.ondata(t,n)}},i.prototype.push=function(e,t){if(this.ondata||ye(5),this.s)this.s.push(e,t);else{if(this.p&&this.p.length){var n=new Te(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length)}else this.p=e;this.p.length>2&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,t),this.p=null)}},i}(),$m=function(){function i(e,t){dc.call(this,e,t),this.queuedSize=0,this.G=Ad,this.I=bc,this.Z=Cd}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n,r){e.ondata(t,n,r)},this.s.ondrain=function(t){e.queuedSize-=t,e.ondrain&&e.ondrain(t)}},i.prototype.push=function(e,t){this.queuedSize+=e.length,dc.prototype.push.call(this,e,t)},i}();wc=function(i,e,t,n){for(var r in i){var s=i[r],a=e+r,o=n;Array.isArray(s)&&(o=ls(n,s[1]),s=s[0]),s instanceof Te?t[a]=[s,o]:(t[a+="/"]=[new Te(0),o],wc(s,a,t,n))}},ad=typeof TextEncoder!="undefined"&&new TextEncoder,pc=typeof TextDecoder!="undefined"&&new TextDecoder,Ld=0;try{pc.decode(qn,{stream:!0}),Ld=1}catch{}Id=function(i){for(var e="",t=0;;){var n=i[t++],r=(n>127)+(n>223)+(n>239);if(t+r>i.length)return{s:e,r:Zt(i,t-1)};r?r==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}},tg=function(){function i(e){this.ondata=e,Ld?this.t=new TextDecoder:this.p=qn}return i.prototype.push=function(e,t){if(this.ondata||ye(5),t=!!t,this.t){this.ondata(this.t.decode(e,{stream:!0}),t),t&&(this.t.decode().length&&ye(8),this.t=null);return}this.p||ye(4);var n=new Te(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length);var r=Id(n),s=r.s,a=r.r;t?(a.length&&ye(8),this.p=null):this.p=a,this.ondata(s,t)},i}(),ng=function(){function i(e){this.ondata=e}return i.prototype.push=function(e,t){this.ondata||ye(5),this.d&&ye(4),this.ondata(Zn(e),this.d=t||!1)},i}();Ud=function(i){return i==1?3:i<6?2:i==9?1:0},Dd=function(i,e){return e+30+At(i,e+26)+At(i,e+28)},Nd=function(i,e,t){var n=At(i,e+28),r=Ec(i.subarray(e+46,e+46+n),!(At(i,e+8)&2048)),s=e+46+n,a=it(i,e+20),o=t&&a==4294967295?Od(i,s):[a,it(i,e+24),it(i,e+42)],c=o[0],l=o[1],h=o[2];return[At(i,e+10),c,l,r,s+At(i,e+30)+At(i,e+32),h]},Od=function(i,e){for(;At(i,e)!=1;e+=4+At(i,e+2));return[rc(i,e+12),rc(i,e+4),rc(i,e+20)]},Yn=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;n>65535&&ye(9),e+=n+4}return e},or=function(i,e,t,n,r,s,a,o){var c=n.length,l=t.extra,h=o&&o.length,u=Yn(l);He(i,e,a!=null?33639248:67324752),e+=4,a!=null&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression&255,i[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&ye(10),He(i,e,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(He(i,e,t.crc),He(i,e+4,s<0?-s-2:s),He(i,e+8,t.size)),He(i,e+12,c),He(i,e+14,u),e+=16,a!=null&&(He(i,e,h),He(i,e+6,t.attrs),He(i,e+10,a),e+=14),i.set(n,e),e+=c,u)for(var m in l){var y=l[m],f=y.length;He(i,e,+m),He(i,e+2,f),i.set(y,e+4),e+=4+f}return h&&(i.set(o,e),e+=h),e},Tc=function(i,e,t,n,r){He(i,e,101010256),He(i,e+8,t),He(i,e+10,t),He(i,e+12,n),He(i,e+16,r)},ss=function(){function i(e){this.filename=e,this.c=ur(),this.size=0,this.compression=0}return i.prototype.process=function(e,t){this.ondata(null,e,t)},i.prototype.push=function(e,t){this.ondata||ye(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},i}(),ig=function(){function i(e,t){var n=this;t||(t={}),ss.call(this,e),this.d=new Jt(t,function(r,s){n.ondata(null,r,s)}),this.compression=8,this.flag=Ud(t.level)}return i.prototype.process=function(e,t){try{this.d.push(e,t)}catch(n){this.ondata(n,null,t)}},i.prototype.push=function(e,t){ss.prototype.push.call(this,e,t)},i}(),rg=function(){function i(e,t){var n=this;t||(t={}),ss.call(this,e),this.d=new Ed(t,function(r,s,a){n.ondata(r,s,a)}),this.compression=8,this.flag=Ud(t.level),this.terminate=this.d.terminate}return i.prototype.process=function(e,t){this.d.push(e,t)},i.prototype.push=function(e,t){ss.prototype.push.call(this,e,t)},i}(),sg=function(){function i(e){this.ondata=e,this.u=[],this.d=1}return i.prototype.add=function(e){var t=this;if(this.ondata||ye(5),this.d&2)this.ondata(ye(4+(this.d&1)*8,0,1),null,!1);else{var n=Zn(e.filename),r=n.length,s=e.comment,a=s&&Zn(s),o=r!=e.filename.length||a&&s.length!=a.length,c=r+Yn(e.extra)+30;r>65535&&this.ondata(ye(11,0,1),null,!1);var l=new Te(c);or(l,0,e,n,o,-1);var h=[l],u=function(){for(var f=0,_=h;f<_.length;f++){var g=_[f];t.ondata(null,g,!1)}h=[]},d=this.d;this.d=0;var p=this.u.length,m=ls(e,{f:n,u:o,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(u(),d){var f=t.u[p+1];f?f.r():t.d=1}d=1}}),y=0;e.ondata=function(f,_,g){if(f)t.ondata(f,_,g),t.terminate();else if(y+=_.length,h.push(_),g){var v=new Te(16);He(v,0,134695760),He(v,4,e.crc),He(v,8,y),He(v,12,e.size),h.push(v),m.c=y,m.b=c+y+16,m.crc=e.crc,m.size=e.size,d&&m.r(),d=1}else d&&u()},this.u.push(m)}},i.prototype.end=function(){var e=this;if(this.d&2){this.ondata(ye(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var e=0,t=0,n=0,r=0,s=this.u;r<s.length;r++){var a=s[r];n+=46+a.f.length+Yn(a.extra)+(a.o?a.o.length:0)}for(var o=new Te(n+22),c=0,l=this.u;c<l.length;c++){var a=l[c];or(o,e,a,a.f,a.u,-a.c-2,t,a.o),e+=46+a.f.length+Yn(a.extra)+(a.o?a.o.length:0),t+=a.b}Tc(o,e,this.u.length,n,t),this.ondata(null,o,!0),this.d=2},i.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var n=t[e];n.t()}this.d=2},i}();Fd=function(){function i(){}return i.prototype.push=function(e,t){this.ondata(null,e,t)},i.compression=0,i}(),lg=function(){function i(){var e=this;this.i=new Dt(function(t,n){e.ondata(null,t,n)})}return i.prototype.push=function(e,t){try{this.i.push(e,t)}catch(n){this.ondata(n,null,t)}},i.compression=8,i}(),cg=function(){function i(e,t){var n=this;t<32e4?this.i=new Dt(function(r,s){n.ondata(null,r,s)}):(this.i=new bc(function(r,s,a){n.ondata(r,s,a)}),this.terminate=this.i.terminate)}return i.prototype.push=function(e,t){this.i.terminate&&(e=Zt(e,0)),this.i.push(e,t)},i.compression=8,i}(),hg=function(){function i(e){this.onfile=e,this.k=[],this.o={0:Fd},this.p=qn}return i.prototype.push=function(e,t){var n=this;if(this.onfile||ye(5),this.p||ye(4),this.c>0){var r=Math.min(this.c,e.length),s=e.subarray(0,r);if(this.c-=r,this.d?this.d.push(s,!this.c):this.k[0].push(s),e=e.subarray(r),e.length)return this.push(e,t)}else{var a=0,o=0,c=void 0,l=void 0;this.p.length?e.length?(l=new Te(this.p.length+e.length),l.set(this.p),l.set(e,this.p.length)):l=this.p:l=e;for(var h=l.length,u=this.c,d=u&&this.d,p=function(){var _,g=it(l,o);if(g==67324752){a=1,c=o,m.d=null,m.c=0;var v=At(l,o+6),x=At(l,o+8),E=v&2048,M=v&8,w=At(l,o+26),L=At(l,o+28);if(h>o+30+w+L){var P=[];m.k.unshift(P),a=2;var U=it(l,o+18),k=it(l,o+22),R=Ec(l.subarray(o+30,o+=30+w),!E);U==4294967295?(_=M?[-2]:Od(l,o),U=_[0],k=_[1]):M&&(U=-1),o+=L,m.c=U;var z,H={name:R,compression:x,start:function(){if(H.ondata||ye(5),!U)H.ondata(null,qn,!0);else{var Q=n.o[x];Q||H.ondata(ye(14,"unknown compression type "+x,1),null,!1),z=U<0?new Q(R):new Q(R,U,k),z.ondata=function(K,G,Z){H.ondata(K,G,Z)};for(var oe=0,V=P;oe<V.length;oe++){var j=V[oe];z.push(j,!1)}n.k[0]==P&&n.c?n.d=z:z.push(qn,!0)}},terminate:function(){z&&z.terminate&&z.terminate()}};U>=0&&(H.size=U,H.originalSize=k),m.onfile(H)}return"break"}else if(u){if(g==134695760)return c=o+=12+(u==-2&&8),a=3,m.c=0,"break";if(g==33639248)return c=o-=4,a=3,m.c=0,"break"}},m=this;o<h-4;++o){var y=p();if(y==="break")break}if(this.p=qn,u<0){var f=a?l.subarray(0,c-12-(u==-2&&8)-(it(l,c-16)==134695760&&4)):l.subarray(0,o);d?d.push(f,!!a):this.k[+(a==2)].push(f)}if(a&2)return this.push(l.subarray(o),t);this.p=l.subarray(o)}t&&(this.c&&ye(13),this.p=null)},i.prototype.register=function(e){this.o[e.compression]=e},i}(),qa=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});var tn=[{key:"candy-stripes",name:"\u7CD6\u679C\u6761\u7EB9",size:[3.289,2.578],base:"#f7907c",back:"#fbf6ee",card:"#e24034",print:!0},{key:"strawberry-stripes",name:"\u8349\u8393\u6761\u7EB9",size:[3.467,2.25],base:"#f5707c",back:"#fbf6f0",card:"#f398b8",print:!0},{key:"bunnies",name:"\u5C0F\u5154",size:[3.467,2.578],base:"#f7cBCD",back:"#fcf7f4",card:"#f1aab8",print:!0},{key:"gingham",name:"\u7EFF\u683C\u7EB9",size:[3.319,2.447],base:"#bdc16c",back:"#faf7ec",card:"#8ca24a",print:!0},{key:"pool-stripes",name:"\u6CF3\u6C60\u6761\u7EB9",size:[3.086,2.578],base:"#57c186",back:"#f8f9f4",card:"#42aa4a",print:!0},{key:"lemonade-stripes",name:"\u67E0\u6AAC\u6761\u7EB9",size:[2.806,2.578],base:"#fbea76",back:"#fdfaee",card:"#fad634",print:!0},{key:"bubblegum",name:"\u6CE1\u6CE1\u7CD6\u7C89",size:[3.467,2.578],base:"#fb76a3",back:"#fca0c0",card:"#f26898"},{key:"tangerine",name:"\u6A58\u5B50\u6A59",size:[3.467,2.578],base:"#fcbf20",back:"#fdd260",card:"#f7ac1a"},{key:"lemon",name:"\u67E0\u6AAC\u9EC4",size:[3.467,2.578],base:"#fce22d",back:"#fdec78",card:"#fad424"},{key:"lime",name:"\u9752\u67E0\u7EFF",size:[3.467,2.578],base:"#aada5d",back:"#c6e692",card:"#92ca4c"},{key:"pistachio",name:"\u5F00\u5FC3\u679C\u7EFF",size:[3.467,2.578],base:"#d4e9a3",back:"#e4f1c6",card:"#beda88"},{key:"mint",name:"\u8584\u8377\u7EFF",size:[3.467,2.578],base:"#b1e3bb",back:"#ceeed4",card:"#92d4a4"},{key:"sky",name:"\u5929\u7A7A\u84DD",size:[3.467,2.578],base:"#8fdef9",back:"#baeafb",card:"#68c6f0"},{key:"powder",name:"\u7C89\u84DD",size:[3.467,2.578],base:"#c5e7f8",back:"#daf0fb",card:"#a8d4f0"},{key:"lilac",name:"\u4E01\u9999\u7D2B",size:[3.467,2.578],base:"#e8cdf0",back:"#f0def6",card:"#d4b6e8"},{key:"violet",name:"\u7D2B\u7F57\u5170",size:[3.467,2.578],base:"#5048a2",back:"#7a72c0",card:"#463e96"}],ao=tn.filter(i=>!i.print),wr=[{key:"none",name:"\u4E0D\u8D34"},{key:"heart",name:"\u7231\u5FC3",size:.24},{key:"star",name:"\u91D1\u661F",size:.25},{key:"strawberry",name:"\u8349\u8393",size:.3},{key:"cherries",name:"\u6A31\u6843",size:.32},{key:"seal",name:"\u82B1\u6735\u5370\u7AE0",size:.3},{key:"forget-me-not",name:"\u52FF\u5FD8\u6211",size:.36},{key:"plumeria",name:"\u9E21\u86CB\u82B1",size:.36}],Er=[{key:"rainbow",name:"\u5F69\u8679",colors:["#ea4054","#fac834","#4cb060","#52a4ec","#f692ba","#fcfaf6","#f88434","#a078dc"]},{key:"blush",name:"\u816E\u7EA2",colors:["#f8bccc","#f092ac","#fcdee6","#fdfaf8"]},{key:"kraft",name:"\u725B\u76AE\u7EB8",colors:["#cca270","#ba8c5a","#dab88a"]},{key:"snow",name:"\u96EA\u767D",colors:["#ffffff","#f7f5f1","#eceae5"]}],Tr=[{key:"cream",name:"\u5976\u6CB9\u7F0E\u5E26",kind:"satin",color:"#f2ead8",dark:"#d8cbb0"},{key:"blush",name:"\u816E\u7EA2\u7F0E\u5E26",kind:"satin",color:"#f3cfd6",dark:"#d9a5b0"},{key:"cherry",name:"\u6A31\u6843\u7F0E\u5E26",kind:"satin",color:"#c93248",dark:"#9d1f33"},{key:"sage",name:"\u9F20\u5C3E\u8349\u7F0E\u5E26",kind:"satin",color:"#b9c7ad",dark:"#93a486"},{key:"navy",name:"\u85CF\u9752\u7F0E\u5E26",kind:"satin",color:"#27324f",dark:"#141d33"},{key:"picnic",name:"\u7EA2\u683C\u7EB9\u7F0E\u5E26",kind:"check",color:"#ce343a",light:"#fcf8f2"},{key:"check",name:"\u7EFF\u683C\u7EB9\u7F0E\u5E26",kind:"check",color:"#4f8a52",light:"#fbf8ee"},{key:"none",name:"\u65E0\u8774\u8776\u7ED3",kind:"none",color:"#ffffff",dark:"#dddddd"}],ht=[{key:"write",name:"\u5199\u4E0B\u613F\u671B",hint:"\u5728\u7EB8\u6761\u4E0A\u5199\u4E0B\u613F\u671B",how:"\u5199\u5728\u4E00\u5F20\u7EB8\u6761\u4E0A\uFF0C\u5F85\u4F1A\u513F\u5377\u8FDB\u7CD6\u679C\u91CC\u3002"},{key:"slip",name:"\u5377\u8D77\u7EB8\u6761",hint:"\u6CBF\u7740\u7EB8\u6761\u62D6\u52A8\uFF0C\u628A\u5B83\u5377\u8D77\u6765",how:"\u6CBF\u7740\u7EB8\u6761\u62D6\u52A8\uFF0C\u628A\u5B83\u5377\u5F97\u7D27\u4E00\u70B9\u3002",hand:!0},{key:"paper",name:"\u6311\u9009\u7CD6\u7EB8",hint:"\u6311\u4E00\u5F20\u7CD6\u7EB8\u628A\u5B83\u5305\u8D77\u6765"},{key:"glue",name:"\u6D82\u4E0A\u80F6\u6C34",hint:"\u6CBF\u7740\u5E95\u8FB9\u62D6\u52A8\uFF0C\u6D82\u4E0A\u80F6\u6C34",how:"\u7528\u80F6\u68D2\u6CBF\u7740\u7EB8\u7684\u5E95\u8FB9\u6D82\u4E00\u904D\uFF1A\u6A2A\u7740\u62D6\u8FC7\u53BB\u3002",hand:!0},{key:"roll",name:"\u5377\u6210\u7CD6\u679C",hint:"\u5411\u4E0B\u62D6\u52A8\uFF0C\u628A\u7CD6\u7EB8\u5377\u5728\u7EB8\u6761\u4E0A",how:"\u628A\u7CD6\u7EB8\u7ED5\u7740\u7EB8\u6761\u5377\u6210\u7B52\uFF1A\u987A\u7740\u5B83\u5411\u4E0B\u62D6\u3002",hand:!0},{key:"pinch",name:"\u634F\u7D27\u4E24\u7AEF",hint:"\u6309\u4F4F\u4E24\u7AEF\uFF0C\u628A\u5B83\u4EEC\u634F\u6241",how:"\u6309\u4F4F\u7CD6\u679C\u7684\u4E24\u7AEF\uFF0C\u634F\u6241\u3002",hand:!0},{key:"crimp",name:"\u538B\u51FA\u8936\u8FB9",hint:"\u7528\u538B\u8936\u5668\u538B\u8FC7\u4E24\u7AEF",how:"\u628A\u4E24\u7AEF\u653E\u8FDB\u538B\u8936\u5668\u91CC\u538B\u4E00\u904D\uFF1A\u5411\u4E0B\u62D6\u3002",hand:!0},{key:"cut",name:"\u526A\u51FA\u82B1\u8FB9",hint:"\u7528\u82B1\u8FB9\u526A\u6CBF\u7740\u4E24\u7AEF\u526A\u4E0A\u53BB",how:"\u7528\u82B1\u8FB9\u526A\u628A\u4E24\u7AEF\u526A\u51FA\u952F\u9F7F\uFF1A\u6CBF\u7740\u5B83\u5411\u4E0A\u62D6\u3002",hand:!0},{key:"sticker",name:"\u8D34\u4E0A\u8D34\u7EB8",hint:"\u70B9\u4E00\u4E0B\u7CD6\u679C\uFF0C\u628A\u8D34\u7EB8\u8D34\u4E0A\u53BB",hand:!0},{key:"box",name:"\u653E\u8FDB\u76D2\u5B50",hint:"\u5168\u90E8\u505A\u597D\u4E86"}],xp=ht.map(i=>i.key),oo=12,Wt={to:24,from:24,wish:140},nh=[["candy-stripes","heart"],["bubblegum","heart"],["lemon","star"],["pool-stripes","none"],["lilac","heart"],["bunnies","none"],["mint","heart"],["tangerine","cherries"],["strawberry-stripes","none"],["sky","heart"],["gingham","strawberry"],["violet","star"]],Sr={to:"",from:"",lid:"bubblegum",ribbon:"cream",filler:"rainbow",photo:""};function Rr(i=0){let[e,t]=nh[i%nh.length];return{wish:"",paper:e,sticker:t,step:"write",uid:`c${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`}}function xn(i){return tn.find(e=>e.key===i)||tn[0]}function lo(i){return wr.find(e=>e.key===i)||wr[0]}function _s(i){return Er.find(e=>e.key===i)||Er[0]}function Ai(i){return Tr.find(e=>e.key===i)||Tr[0]}function qe(i){return xp.indexOf(i)}function Mp(i,e=Wt.wish){return String(i!=null?i:"").replace(/\r\n?/g,`
`).replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060\ufeff]+/g," ").split(`
`).map(t=>t.replace(/\s+/g," ").trim()).filter(Boolean).slice(0,4).join(`
`).slice(0,e)}function Ar(i,e=Wt.to){return String(i!=null?i:"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060\ufeff]+/g," ").replace(/\s+/g," ").trim().slice(0,e)}function ih(i={}){let e=Array.isArray(i.papers)?i.papers.filter(r=>typeof r=="string"&&/^data:image\/(jpeg|webp|png);base64,/.test(r)).slice(0,4):[],t=(Array.isArray(i.candies)?i.candies:[]).slice(0,oo).map((r={})=>({wish:Mp(r.wish),paper:tn.some(s=>s.key===r.paper)||typeof r.paper=="string"&&r.paper.startsWith("own-")?r.paper:tn[0].key,sticker:wr.some(s=>s.key===r.sticker)?r.sticker:"none",step:"done"})),n=typeof i.photo=="string"&&/^data:image\/(jpeg|webp|png);base64,/.test(i.photo)?i.photo:"";return{v:1,to:Ar(i.to,Wt.to),from:Ar(i.from,Wt.from),lid:ao.some(r=>r.key===i.lid)?i.lid:Sr.lid,ribbon:Tr.some(r=>r.key===i.ribbon)?i.ribbon:Sr.ribbon,filler:Er.some(r=>r.key===i.filler)?i.filler:Sr.filler,candies:t.length?t:[Rr(0)],...n?{photo:n}:{},...e.length?{papers:e}:{}}}var co=new Map;function xs(i,e){i.save(),i.lineJoin="round",i.lineCap="round",i.shadowColor="rgba(70,35,20,.28)",i.shadowBlur=8,i.shadowOffsetY=3,i.lineWidth=14,i.strokeStyle="#fffdf8",e(),i.stroke(),i.restore(),i.save(),i.lineJoin="round",i.lineCap="round",i.lineWidth=7,i.strokeStyle="rgba(255,255,255,.9)",e(),i.stroke(),i.restore()}function rh(i,e){i.beginPath(),i.moveTo(0,e*.36),i.bezierCurveTo(-e*.1,e*.12,-e*.48,e*.06,-e*.48,-e*.16),i.bezierCurveTo(-e*.48,-e*.4,-e*.18,-e*.46,0,-e*.2),i.bezierCurveTo(e*.18,-e*.46,e*.48,-e*.4,e*.48,-e*.16),i.bezierCurveTo(e*.48,e*.06,e*.1,e*.12,0,e*.36),i.closePath()}function sh(i,e){i.beginPath();for(let n=0;n<5*2;n++){let r=n%2===0?e*.5:e*.21,s=-Math.PI/2+n*Math.PI/5,a=Math.cos(s)*r,o=Math.sin(s)*r;n===0?i.moveTo(a,o):i.lineTo(a,o)}i.closePath()}function ho(i,e,t,n,r,s={}){let{petalLen:a=.5,petalWid:o=.24,rotate:c=0,outline:l=!0}=s,h=()=>{i.beginPath();for(let u=0;u<t;u++){let d=c+u*Math.PI*2/t;i.save(),i.rotate(d),i.ellipse(0,-e*a*.52,e*o,e*a*.5,0,0,Math.PI*2),i.restore()}};l&&(i.save(),i.shadowColor="rgba(60,40,20,.24)",i.shadowBlur=7,i.shadowOffsetY=3,i.lineWidth=15,i.strokeStyle="#fffdf8",h(),i.stroke(),i.restore()),i.save(),h(),i.fillStyle=n,i.fill(),i.restore(),i.beginPath(),i.arc(0,0,e*.15,0,Math.PI*2),i.fillStyle=r,i.fill()}function bp(i,e,t=256){i.clearRect(0,0,t,t),i.save(),i.translate(t/2,t/2);let n=t*.78;if(e==="heart"){let r=i.createLinearGradient(-n*.3,-n*.3,n*.35,n*.4);r.addColorStop(0,"#ff7fa6"),r.addColorStop(.55,"#f23f72"),r.addColorStop(1,"#c91f51"),xs(i,()=>rh(i,n)),i.beginPath(),rh(i,n),i.fillStyle=r,i.fill(),i.beginPath(),i.ellipse(-n*.19,-n*.19,n*.08,n*.045,-.7,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.65)",i.fill()}else if(e==="star"){let r=i.createLinearGradient(0,-n*.5,0,n*.5);r.addColorStop(0,"#ffe58a"),r.addColorStop(.55,"#f7c53d"),r.addColorStop(1,"#e3a31e"),xs(i,()=>sh(i,n)),i.beginPath(),sh(i,n),i.fillStyle=r,i.fill(),i.beginPath(),i.moveTo(-n*.09,-n*.28),i.lineTo(n*.06,-n*.05),i.strokeStyle="rgba(255,255,255,.7)",i.lineWidth=n*.035,i.stroke()}else if(e==="strawberry"){xs(i,()=>{i.beginPath(),i.moveTo(0,n*.48),i.bezierCurveTo(-n*.38,n*.22,-n*.42,-n*.18,-n*.12,-n*.28),i.bezierCurveTo(-n*.04,-n*.32,n*.04,-n*.32,n*.12,-n*.28),i.bezierCurveTo(n*.42,-n*.18,n*.38,n*.22,0,n*.48),i.closePath()});let r=i.createLinearGradient(0,-n*.3,0,n*.5);r.addColorStop(0,"#ff6b78"),r.addColorStop(1,"#cf2338"),i.beginPath(),i.moveTo(0,n*.48),i.bezierCurveTo(-n*.38,n*.22,-n*.42,-n*.18,-n*.12,-n*.28),i.bezierCurveTo(-n*.04,-n*.32,n*.04,-n*.32,n*.12,-n*.28),i.bezierCurveTo(n*.42,-n*.18,n*.38,n*.22,0,n*.48),i.closePath(),i.fillStyle=r,i.fill();for(let s=0;s<10;s++){let a=s*2.399%(Math.PI*2),o=n*(.1+s*37%20/100);i.beginPath(),i.ellipse(Math.cos(a)*o,Math.sin(a)*o*.8+n*.05,n*.014,n*.026,a,0,Math.PI*2),i.fillStyle="#ffe9a6",i.fill()}for(let s=0;s<5;s++)i.save(),i.rotate(s*Math.PI*2/5-Math.PI/2),i.beginPath(),i.ellipse(0,-n*.28,n*.1,n*.055,.5,0,Math.PI*2),i.fillStyle="#4d9a45",i.fill(),i.restore();i.beginPath(),i.arc(0,-n*.3,n*.045,0,Math.PI*2),i.fillStyle="#3d7f38",i.fill()}else if(e==="cherries"){xs(i,()=>{i.beginPath(),i.moveTo(-n*.16,-n*.02),i.bezierCurveTo(-n*.06,-n*.3,n*.1,-n*.42,n*.22,-n*.44),i.moveTo(n*.18,n*.02),i.bezierCurveTo(n*.16,-n*.22,n*.22,-n*.38,n*.3,-n*.44),i.strokeStyle="#5d8a3a",i.lineWidth=n*.035,i.stroke()});for(let[r,s,a]of[[-n*.17,n*.16,n*.22],[n*.2,n*.2,n*.22]]){let o=i.createRadialGradient(r-a*.3,s-a*.3,a*.2,r,s,a);o.addColorStop(0,"#ff7b86"),o.addColorStop(1,"#c51f36"),i.beginPath(),i.arc(r,s,a,0,Math.PI*2),i.fillStyle=o,i.fill(),i.strokeStyle="#fffdf8",i.lineWidth=7,i.stroke(),i.beginPath(),i.ellipse(r-a*.32,s-a*.36,a*.18,a*.1,-.7,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.6)",i.fill()}i.beginPath(),i.ellipse(n*.3,-n*.34,n*.11,n*.05,-.5,0,Math.PI*2),i.fillStyle="#5d9a43",i.fill()}else if(e==="seal"){i.save(),i.shadowColor="rgba(60,40,20,.22)",i.shadowBlur=8,i.shadowOffsetY=3,i.beginPath();let r=14;for(let s=0;s<r;s++){let a=s*Math.PI*2/r,o=s%2===0?n*.48:n*.43,c=Math.cos(a)*o,l=Math.sin(a)*o;s===0?i.moveTo(c,l):i.lineTo(c,l)}i.closePath(),i.fillStyle="#fffdf8",i.fill(),i.restore(),i.beginPath(),i.arc(0,0,n*.3,0,Math.PI*2),i.fillStyle="#f6b7c8",i.fill(),ho(i,n*.72,5,"#fff8ef","#e8a93a",{petalLen:.5,petalWid:.2})}else e==="forget-me-not"?(ho(i,n,5,"#7cb7ee","#f6cf4a",{petalLen:.56,petalWid:.24,rotate:-Math.PI/2}),i.beginPath(),i.arc(0,0,n*.06,0,Math.PI*2),i.fillStyle="#e8a93a",i.fill()):e==="plumeria"&&(ho(i,n,5,"#fffdf6","#f6c84a",{petalLen:.6,petalWid:.22,rotate:-Math.PI/2}),i.beginPath(),i.arc(0,0,n*.07,0,Math.PI*2),i.fillStyle="#e9a52e",i.fill());i.restore()}function Ms(i,e=256){let t=document.createElement("canvas");return t.width=e,t.height=e,bp(t.getContext("2d"),i,e),t}function uo(i){if(i==="none")return"";let e=`${i}-256`;return co.has(e)||co.set(e,Ms(i,256).toDataURL("image/png")),co.get(e)}var bs=class{constructor(){this.enabled=!0,this.ctx=null,this.noise=null}ensure(){if(!this.enabled)return null;if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e;let t=Math.floor(this.ctx.sampleRate*1.2),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=n.getChannelData(0);for(let s=0;s<t;s++)r[s]=Math.random()*2-1;this.noise=n}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(e){this.enabled=e,!e&&this.ctx&&this.ctx.suspend().catch(()=>{}),e&&this.ensure()}noiseBurst({dur:e=.2,gain:t=.08,freq:n=1800,q:r=.8,type:s="bandpass",delay:a=0,attack:o=.005}={}){let c=this.ensure();if(!c)return;let l=c.currentTime+a,h=c.createBufferSource();h.buffer=this.noise,h.loop=!0;let u=c.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(n,l),u.Q.value=r;let d=c.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(t,l+o),d.gain.exponentialRampToValueAtTime(1e-4,l+e),h.connect(u).connect(d).connect(c.destination),h.start(l),h.stop(l+e+.03)}tone({freq:e=600,dur:t=.12,gain:n=.04,type:r="sine",delay:s=0,slide:a=0}={}){let o=this.ensure();if(!o)return;let c=o.currentTime+s,l=o.createOscillator();l.type=r,l.frequency.setValueAtTime(e,c),a&&l.frequency.exponentialRampToValueAtTime(Math.max(40,e+a),c+t);let h=o.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(n,c+.01),h.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h).connect(o.destination),l.start(c),l.stop(c+t+.02)}rustle(){this.noiseBurst({dur:.28,gain:.05,freq:2600,q:.6})}slip(){this.noiseBurst({dur:.5,gain:.055,freq:2200,q:.7}),this.tone({freq:220,dur:.18,gain:.015,type:"triangle"})}glue(){this.noiseBurst({dur:.18,gain:.04,freq:1200,q:1.8}),this.tone({freq:420,dur:.1,gain:.015,type:"sawtooth"})}roll(){this.noiseBurst({dur:.55,gain:.05,freq:1700,q:.7})}pinch(){this.noiseBurst({dur:.12,gain:.04,freq:900,q:1.2})}crimp(){for(let e=0;e<5;e++)this.noiseBurst({dur:.06,gain:.03,freq:1600,q:2.2,delay:e*.07})}snip(){this.noiseBurst({dur:.06,gain:.08,freq:5200,q:2.5}),this.tone({freq:1900,dur:.05,gain:.02,type:"square"}),this.noiseBurst({dur:.06,gain:.07,freq:4600,q:2.5,delay:.1}),this.tone({freq:1600,dur:.05,gain:.018,type:"square",delay:.1})}sticker(){this.tone({freq:900,dur:.09,gain:.04,type:"sine",slide:400})}lid(){this.noiseBurst({dur:.22,gain:.06,freq:700,q:1.2}),this.tone({freq:120,dur:.16,gain:.03,type:"sine"})}tear(){this.noiseBurst({dur:.45,gain:.09,freq:3400,q:.6}),this.noiseBurst({dur:.3,gain:.06,freq:5200,q:.8,delay:.12}),this.tone({freq:300,dur:.3,gain:.02,type:"sawtooth",slide:-120})}chime(){[523.25,659.25,783.99].forEach((e,t)=>this.tone({freq:e,dur:.55,gain:.03,type:"sine",delay:t*.09}))}};var Zo="160";var Lu=1,Jl=2,Tn=3,Xn=0,Lt=1,tr=2;var ai=100;var Jo=204,Ko=205;var Iu=0,Sp=1,wp=2,Vn=0,Ep=1,Tp=2,Ap=3,Kl=4,Rp=5,Cp=6;var Uu=300,qi=301,Yi=302,$o=303,Qo=304,Ca=306,el=1e3,on=1001,tl=1002,St=1003,ah=1004;var po=1005;var an=1006,Pp=1007;var Qs=1008;var hi=1009;var $l=1012,Du=1013,Hn=1014,Gn=1015,kr=1016,Nu=1017,Ou=1018,ui=1020;var dn=1023;var di=1026,Zi=1027;var Fu=1029;var Bu=1031,zu=1033,fo=33776,mo=33777,go=33778,vo=33779,oh=35840,lh=35841,ch=35842,hh=35843,ku=36196,uh=37492,dh=37496,ph=37808,fh=37809,mh=37810,gh=37811,vh=37812,yh=37813,_h=37814,xh=37815,Mh=37816,bh=37817,Sh=37818,wh=37819,Eh=37820,Th=37821,yo=36492,Ah=36494,Rh=36495;var Ch=36284,Ph=36285,Lh=36286;var ea=2300,ta=2301,_o=2302,Ih=2400,Uh=2401,Dh=2402;var Hu=3e3,pi=3001;var pn="",Ve="srgb",Rn="srgb-linear",Ql="display-p3",Pa="display-p3-linear",na="linear",je="srgb",ia="rec709",ra="p3";var Ri=7680;var Nh=35044;var Oh="300 es",nl=1035,Ji=2e3,sa=2001,jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}},vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $s=Math.PI/180,il=180/Math.PI;function nr(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(vt[255&i]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[255&e]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[63&t|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[255&n]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Lp(i,e){return(i%e+e)%e}function xo(i,e,t){return(1-t)*i+t*e}function Fh(i){return(i&i-1)==0&&i!==0}function rl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Cr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],y=r[0],f=r[3],_=r[6],g=r[1],v=r[4],x=r[7],E=r[2],M=r[5],w=r[8];return s[0]=a*y+o*g+c*E,s[3]=a*f+o*v+c*M,s[6]=a*_+o*x+c*w,s[1]=l*y+h*g+u*E,s[4]=l*f+h*v+u*M,s[7]=l*_+h*x+u*w,s[2]=d*y+p*g+m*E,s[5]=d*f+p*v+m*M,s[8]=d*_+p*x+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,m=t*u+n*d+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(r*l-h*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(h*t-r*c)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new Le;function Gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ip(){let i=Hr("canvas");return i.style.display="block",i}var Bh={};function Nr(i){i in Bh||(Bh[i]=!0,console.warn(i))}var zh=new Le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kh=new Le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ss={[Rn]:{transfer:na,primaries:ia,toReference:i=>i,fromReference:i=>i},[Ve]:{transfer:je,primaries:ia,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Pa]:{transfer:na,primaries:ra,toReference:i=>i.applyMatrix3(kh),fromReference:i=>i.applyMatrix3(zh)},[Ql]:{transfer:je,primaries:ra,toReference:i=>i.convertSRGBToLinear().applyMatrix3(kh),fromReference:i=>i.applyMatrix3(zh).convertLinearToSRGB()}},Up=new Set([Rn,Pa]),We={enabled:!0,_workingColorSpace:Rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Up.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ss[e].toReference;return(0,Ss[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ss[i].primaries},getTransfer:function(i){return i===pn?na:Ss[i].transfer}};function Xi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function bo(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Ci,aa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ci===void 0&&(Ci=Hr("canvas")),Ci.width=e.width,Ci.height=e.height;let n=Ci.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ci}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Xi(s[a]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Xi(t[n]/255)):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=nr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(So(r[a].image)):s.push(So(r[a]))}else s=So(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Np=0,Et=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,s=1006,a=1008,o=1023,c=1009,l=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=nr(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===pi?Ve:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case el:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case el:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ve?pi:Hu}set encoding(e){Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===pi?Ve:pn}};Et.DEFAULT_IMAGE=null,Et.DEFAULT_MAPPING=Uu,Et.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],y=c[2],f=c[6],_=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(p+1)/2,E=(_+1)/2,M=(h+d)/4,w=(u+y)/4,L=(m+f)/4;return v>x&&v>E?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=M/n,s=w/n):x>E?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=M/r,s=L/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=w/s,r=L/s),this.set(n,r,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(u-y)/g,this.z=(d-h)/g,this.w=Math.acos((l+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends jn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===pi?Ve:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Et(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends Et{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var al=class extends Et{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=y);if(u!==y||c!==d||l!==p||h!==m){let f=1-o,_=c*d+l*p+h*m+u*y,g=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let E=Math.sqrt(v),M=Math.atan2(E,_*g);f=Math.sin(f*M)/E,o=Math.sin(o*M)/E}let x=o*g;if(c=c*f+d*x,l=l*f+p*x,h=h*f+m*x,u=u*f+y*x,f===1-o){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+c*p-l*d,e[t+1]=c*m+h*d+l*u-o*p,e[t+2]=l*m+h*p+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(r/2),u=o(s/2),d=c(n/2),p=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-r*o,this._w=a*h-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=r+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new A,Hh=new Bt,fn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nn):nn.fromBufferAttribute(s,a),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(e.matrixWorld),this.union(ws)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Es.subVectors(this.max,Pr),Pi.subVectors(e.a,Pr),Li.subVectors(e.b,Pr),Ii.subVectors(e.c,Pr),On.subVectors(Li,Pi),Fn.subVectors(Ii,Li),ti.subVectors(Pi,Ii);let t=[0,-On.z,On.y,0,-Fn.z,Fn.y,0,-ti.z,ti.y,On.z,0,-On.x,Fn.z,0,-Fn.x,ti.z,0,-ti.x,-On.y,On.x,0,-Fn.y,Fn.x,0,-ti.y,ti.x,0];return!!Eo(t,Pi,Li,Ii,Es)&&(t=[1,0,0,0,1,0,0,0,1],!!Eo(t,Pi,Li,Ii,Es)&&(Ts.crossVectors(On,Fn),t=[Ts.x,Ts.y,Ts.z],Eo(t,Pi,Li,Ii,Es)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(nn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new A,new A,new A,new A,new A,new A,new A,new A],nn=new A,ws=new fn,Pi=new A,Li=new A,Ii=new A,On=new A,Fn=new A,ti=new A,Pr=new A,Es=new A,Ts=new A,ni=new A;function Eo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ni.fromArray(i,s);let o=r.x*Math.abs(ni.x)+r.y*Math.abs(ni.y)+r.z*Math.abs(ni.z),c=e.dot(ni),l=t.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Op=new fn,Lr=new A,To=new A,mn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Op.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Lr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(To)),this.expandByPoint(Lr.copy(e.center).sub(To))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new A,Ao=new A,As=new A,Bn=new A,Ro=new A,Rs=new A,Co=new A,fi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ao.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(Ao);let s=.5*e.distanceTo(t),a=-this.direction.dot(As),o=Bn.dot(this.direction),c=-Bn.dot(As),l=Bn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=s*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ao).addScaledVector(As,d),p}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let n=bn.dot(this.direction),r=bn.dot(bn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r?null:((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>r?null:((o>n||n!=n)&&(n=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,r,s){Ro.subVectors(t,e),Rs.subVectors(n,e),Co.crossVectors(Ro,Rs);let a,o=this.direction.dot(Co);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Bn.subVectors(this.origin,e);let c=a*this.direction.dot(Rs.crossVectors(Bn,Rs));if(c<0)return null;let l=a*this.direction.dot(Ro.cross(Bn));if(l<0||c+l>o)return null;let h=-a*Bn.dot(Co);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(e,t,n,r,s,a,o,c,l,h,u,d,p,m,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,h,u,d,p,m,y,f)}set(e,t,n,r,s,a,o,c,l,h,u,d,p,m,y,f){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=h,_[10]=u,_[14]=d,_[3]=p,_[7]=m,_[11]=y,_[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ui.setFromMatrixColumn(e,0).length(),s=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,m=l*h,y=l*u;t[0]=d+y*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,m=l*h,y=l*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,y=o*u;t[0]=c*h,t[4]=m*l-p,t[8]=d*l+y,t[1]=c*u,t[5]=y*l+d,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=y-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*c,p=a*l,m=o*c,y=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+y,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fp,e,Bp)}lookAt(e,t,n){let r=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),zn.crossVectors(n,Ot),zn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),zn.crossVectors(n,Ot)),zn.normalize(),Cs.crossVectors(Ot,zn),r[0]=zn.x,r[4]=Cs.x,r[8]=Ot.x,r[1]=zn.y,r[5]=Cs.y,r[9]=Ot.y,r[2]=zn.z,r[6]=Cs.z,r[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],y=n[6],f=n[10],_=n[14],g=n[3],v=n[7],x=n[11],E=n[15],M=r[0],w=r[4],L=r[8],P=r[12],U=r[1],k=r[5],R=r[9],z=r[13],H=r[2],Q=r[6],oe=r[10],V=r[14],j=r[3],K=r[7],G=r[11],Z=r[15];return s[0]=a*M+o*U+c*H+l*j,s[4]=a*w+o*k+c*Q+l*K,s[8]=a*L+o*R+c*oe+l*G,s[12]=a*P+o*z+c*V+l*Z,s[1]=h*M+u*U+d*H+p*j,s[5]=h*w+u*k+d*Q+p*K,s[9]=h*L+u*R+d*oe+p*G,s[13]=h*P+u*z+d*V+p*Z,s[2]=m*M+y*U+f*H+_*j,s[6]=m*w+y*k+f*Q+_*K,s[10]=m*L+y*R+f*oe+_*G,s[14]=m*P+y*z+f*V+_*Z,s[3]=g*M+v*U+x*H+E*j,s[7]=g*w+v*k+x*Q+E*K,s[11]=g*L+v*R+x*oe+E*G,s[15]=g*P+v*z+x*V+E*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-r*l*u-s*o*d+n*l*d+r*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-r*a*p+r*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-r*o*h-t*c*u+t*o*d+r*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],y=e[13],f=e[14],_=e[15],g=u*f*l-y*d*l+y*c*p-o*f*p-u*c*_+o*d*_,v=m*d*l-h*f*l-m*c*p+a*f*p+h*c*_-a*d*_,x=h*y*l-m*u*l+m*o*p-a*y*p-h*o*_+a*u*_,E=m*u*c-h*y*c-m*o*d+a*y*d+h*o*f-a*u*f,M=t*g+n*v+r*x+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=g*w,e[1]=(y*d*s-u*f*s-y*r*p+n*f*p+u*r*_-n*d*_)*w,e[2]=(o*f*s-y*c*s+y*r*l-n*f*l-o*r*_+n*c*_)*w,e[3]=(u*c*s-o*d*s-u*r*l+n*d*l+o*r*p-n*c*p)*w,e[4]=v*w,e[5]=(h*f*s-m*d*s+m*r*p-t*f*p-h*r*_+t*d*_)*w,e[6]=(m*c*s-a*f*s-m*r*l+t*f*l+a*r*_-t*c*_)*w,e[7]=(a*d*s-h*c*s+h*r*l-t*d*l-a*r*p+t*c*p)*w,e[8]=x*w,e[9]=(m*u*s-h*y*s-m*n*p+t*y*p+h*n*_-t*u*_)*w,e[10]=(a*y*s-m*o*s+m*n*l-t*y*l-a*n*_+t*o*_)*w,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*w,e[12]=E*w,e[13]=(h*y*r-m*u*r+m*n*d-t*y*d-h*n*f+t*u*f)*w,e[14]=(m*o*r-a*y*r-m*n*c+t*y*c+a*n*f-t*o*f)*w,e[15]=(a*u*r-h*o*r+h*n*c-t*u*c-a*n*d+t*o*d)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+n,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,m=s*u,y=a*h,f=a*u,_=o*u,g=c*l,v=c*h,x=c*u,E=n.x,M=n.y,w=n.z;return r[0]=(1-(y+_))*E,r[1]=(p+x)*E,r[2]=(m-v)*E,r[3]=0,r[4]=(p-x)*M,r[5]=(1-(d+_))*M,r[6]=(f+g)*M,r[7]=0,r[8]=(m+v)*w,r[9]=(f-g)*w,r[10]=(1-(d+y))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ui.set(r[0],r[1],r[2]).length(),a=Ui.set(r[4],r[5],r[6]).length(),o=Ui.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],rn.copy(this);let c=1/s,l=1/a,h=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=l,rn.elements[5]*=l,rn.elements[6]*=l,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,t.setFromRotationMatrix(rn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=2e3){let c=this.elements,l=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,m;if(o===Ji)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==sa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=2e3){let c=this.elements,l=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*l,p=(n+r)*h,m,y;if(o===Ji)m=(a+s)*u,y=-2*u;else{if(o!==sa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*u,y=-1*u}return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new A,rn=new Ae,Fp=new A(0,0,0),Bp=new A(1,1,1),zn=new A,Cs=new A,Ot=new A,Gh=new Ae,Vh=new Bt,ca=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ca.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},zp=0,Wh=new A,Di=new Bt,Sn=new Ae,Ps=new A,Ir=new A,kp=new A,Hp=new Bt,Xh=new A(1,0,0),jh=new A(0,1,0),qh=new A(0,0,1),Gp={type:"added"},Vp={type:"removed"},Tt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new ca,n=new Bt,r=new A(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Le}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ps.copy(e):Ps.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(Ir,Ps,this.up):Sn.lookAt(Ps,Ir,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),Di.setFromRotationMatrix(Sn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Gp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new A(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new A,wn=new A,Po=new A,En=new A,Ni=new A,Oi=new A,Yh=new A,Lo=new A,Io=new A,Uo=new A,Ls=!1,ci=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sn.subVectors(e,t),r.cross(sn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){sn.subVectors(r,t),wn.subVectors(n,t),Po.subVectors(e,t);let a=sn.dot(sn),o=sn.dot(wn),c=sn.dot(Po),l=wn.dot(wn),h=wn.dot(Po),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getUV(e,t,n,r,s,a,o,c){return Ls===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ls=!0),this.getInterpolation(e,t,n,r,s,a,o,c)}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,En.x),c.addScaledVector(a,En.y),c.addScaledVector(o,En.z),c)}static isFrontFacing(e,t,n,r){return sn.subVectors(n,t),wn.subVectors(e,t),sn.cross(wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),.5*sn.cross(wn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return Ls===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ls=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ni.subVectors(r,n),Oi.subVectors(s,n),Lo.subVectors(e,n);let c=Ni.dot(Lo),l=Oi.dot(Lo);if(c<=0&&l<=0)return t.copy(n);Io.subVectors(e,r);let h=Ni.dot(Io),u=Oi.dot(Io);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ni,a);Uo.subVectors(e,s);let p=Ni.dot(Uo),m=Oi.dot(Uo);if(m>=0&&p<=m)return t.copy(s);let y=p*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Oi,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Yh.subVectors(s,r),o=(u-h)/(u-h+(p-m)),t.copy(r).addScaledVector(Yh,o);let _=1/(f+y+d);return a=y*_,o=d*_,t.copy(n).addScaledVector(Ni,a).addScaledVector(Oi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Do(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ve){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=We.workingColorSpace){if(e=Lp(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Do(a,s,e+1/3),this.g=Do(a,s,e),this.b=Do(a,s,e-1/3)}return We.toWorkingColorSpace(this,r),this}setStyle(e,t=Ve){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ve){let n=Vu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=bo(e.r),this.g=bo(e.g),this.b=bo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ve){return We.fromWorkingColorSpace(yt.copy(this),e),65536*Math.round(dt(255*yt.r,0,255))+256*Math.round(dt(255*yt.g,0,255))+Math.round(dt(255*yt.b,0,255))}getHexString(e=Ve){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(yt.copy(this),t);let n=yt.r,r=yt.g,s=yt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=Ve){We.fromWorkingColorSpace(yt.copy(this),e);let t=yt.r,n=yt.g,r=yt.b;return e!==Ve?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Is);let n=xo(kn.h,Is.h,t),r=xo(kn.s,Is.s,t),s=xo(kn.l,Is.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new Ee;Ee.NAMES=Vu;var Wp=0,mi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=1,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wg=Xp();function Xp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,r[c]=24,r[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,r[c]=-l-1,r[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,r[c]=13,r[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,r[c]=24,r[256|c]=24):(n[c]=31744,n[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var rt=new A,Us=new le,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Us.fromBufferAttribute(this,t),Us.applyMatrix3(e),this.setXY(t,Us.x,Us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix3(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix4(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.applyNormalMatrix(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rt.fromBufferAttribute(this,t),rt.transformDirection(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nh&&(e.usage=this.usage),e}};var ha=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Se=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var jp=0,Xt=new Ae,No=new Tt,Fi=new A,Ft=new fn,Ur=new fn,ut=new A,Ze=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?ua:ha)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Le().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,n){return Xt.makeTranslation(e,t,n),this.applyMatrix4(Xt),this}scale(e,t,n){return Xt.makeScale(e,t,n),this.applyMatrix4(Xt),this}lookAt(e){return No.lookAt(e),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Se(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(ut.addVectors(Ft.min,Ur.min),Ft.expandByPoint(ut),ut.addVectors(Ft.max,Ur.max),Ft.expandByPoint(ut)):(Ft.expandByPoint(Ur.min),Ft.expandByPoint(Ur.max))}Ft.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ut));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ut.fromBufferAttribute(o,l),c&&(Fi.fromBufferAttribute(e,l),ut.add(Fi)),r=Math.max(r,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let U=0;U<o;U++)l[U]=new A,h[U]=new A;let u=new A,d=new A,p=new A,m=new le,y=new le,f=new le,_=new A,g=new A;function v(U,k,R){u.fromArray(r,3*U),d.fromArray(r,3*k),p.fromArray(r,3*R),m.fromArray(a,2*U),y.fromArray(a,2*k),f.fromArray(a,2*R),d.sub(u),p.sub(u),y.sub(m),f.sub(m);let z=1/(y.x*f.y-f.x*y.y);isFinite(z)&&(_.copy(d).multiplyScalar(f.y).addScaledVector(p,-y.y).multiplyScalar(z),g.copy(p).multiplyScalar(y.x).addScaledVector(d,-f.x).multiplyScalar(z),l[U].add(_),l[k].add(_),l[R].add(_),h[U].add(g),h[k].add(g),h[R].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let U=0,k=x.length;U<k;++U){let R=x[U],z=R.start;for(let H=z,Q=z+R.count;H<Q;H+=3)v(n[H+0],n[H+1],n[H+2])}let E=new A,M=new A,w=new A,L=new A;function P(U){w.fromArray(s,3*U),L.copy(w);let k=l[U];E.copy(k),E.sub(w.multiplyScalar(w.dot(k))).normalize(),M.crossVectors(L,k);let R=M.dot(h[U])<0?-1:1;c[4*U]=E.x,c[4*U+1]=E.y,c[4*U+2]=E.z,c[4*U+3]=R}for(let U=0,k=x.length;U<k;++U){let R=x[U],z=R.start;for(let H=z,Q=z+R.count;H<Q;H+=3)P(n[H+0]),P(n[H+1]),P(n[H+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new A,s=new A,a=new A,o=new A,c=new A,l=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ut.fromBufferAttribute(e,t),ut.normalize(),e.setXYZ(t,ut.x,ut.y,ut.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let y=0,f=c.length;y<f;y++){p=o.isInterleavedBufferAttribute?c[y]*o.data.stride+o.offset:c[y]*h;for(let _=0;_<h;_++)d[m++]=l[p++]}return new _t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new Ae,ii=new fi,Ds=new mn,Jh=new A,Bi=new A,zi=new A,ki=new A,Oo=new A,Ns=new A,Os=new le,Fs=new le,Bs=new le,Kh=new A,$h=new A,Qh=new A,zs=new A,ks=new A,xe=class extends Tt{constructor(e=new Ze,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ns.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(Oo.fromBufferAttribute(u,e),a?Ns.addScaledVector(Oo,h):Ns.addScaledVector(Oo.sub(t),h))}t.add(Ns)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),ii.copy(e.ray).recast(e.near),Ds.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Ds,Jh)===null||ii.origin.distanceToSquared(Jh)>(e.far-e.near)**2))return;Zh.copy(s).invert(),ii.copy(e.ray).applyMatrix4(Zh),n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ii)}}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],_=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)r=Hs(this,_,e,n,l,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)r=Hs(this,a,e,n,l,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],_=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)r=Hs(this,_,e,n,l,h,u,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);m<y;m+=3)r=Hs(this,a,e,n,l,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Hs(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Bi),i.getVertexPosition(c,zi),i.getVertexPosition(l,ki);let h=function(u,d,p,m,y,f,_,g){let v;if(v=d.side===Lt?m.intersectTriangle(_,f,y,!0,g):m.intersectTriangle(y,f,_,d.side===Xn,g),v===null)return null;ks.copy(g),ks.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(ks);return x<p.near||x>p.far?null:{distance:x,point:ks.clone(),object:u}}(i,e,t,n,Bi,zi,ki,zs);if(h){r&&(Os.fromBufferAttribute(r,o),Fs.fromBufferAttribute(r,c),Bs.fromBufferAttribute(r,l),h.uv=ci.getInterpolation(zs,Bi,zi,ki,Os,Fs,Bs,new le)),s&&(Os.fromBufferAttribute(s,o),Fs.fromBufferAttribute(s,c),Bs.fromBufferAttribute(s,l),h.uv1=ci.getInterpolation(zs,Bi,zi,ki,Os,Fs,Bs,new le),h.uv2=h.uv1),a&&(Kh.fromBufferAttribute(a,o),$h.fromBufferAttribute(a,c),Qh.fromBufferAttribute(a,l),h.normal=ci.getInterpolation(zs,Bi,zi,ki,Kh,$h,Qh,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new A,materialIndex:0};ci.getNormal(Bi,zi,ki,u.normal),h.face=u}return h}var It=class i extends Ze{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function m(y,f,_,g,v,x,E,M,w,L,P){let U=x/w,k=E/L,R=x/2,z=E/2,H=M/2,Q=w+1,oe=L+1,V=0,j=0,K=new A;for(let G=0;G<oe;G++){let Z=G*k-z;for(let ce=0;ce<Q;ce++){let T=ce*U-R;K[y]=T*g,K[f]=Z*v,K[_]=H,l.push(K.x,K.y,K.z),K[y]=0,K[f]=0,K[_]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(ce/w),u.push(1-G/L),V+=1}}for(let G=0;G<L;G++)for(let Z=0;Z<w;Z++){let ce=d+Z+Q*G,T=d+Z+Q*(G+1),b=d+(Z+1)+Q*(G+1),D=d+(Z+1)+Q*G;c.push(ce,T,D),c.push(T,b,D),j+=6}o.addGroup(p,j,P),p+=j,d+=V}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function bt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let r in n)e[r]=n[r]}return e}function Wu(i){return i.getRenderTarget()===null?i.outputColorSpace:We.workingColorSpace}var qp={clone:Ki,merge:bt},Pn=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Vr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wt=class extends Vr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*il*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*$s*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*il*Math.atan(Math.tan(.5*$s*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*$s*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hi=-90,ol=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wt(Hi,1,e,t);r.layers=this.layers,this.add(r);let s=new wt(Hi,1,e,t);s.layers=this.layers,this.add(s);let a=new wt(Hi,1,e,t);a.layers=this.layers,this.add(a);let o=new wt(Hi,1,e,t);o.layers=this.layers,this.add(o);let c=new wt(Hi,1,e,t);c.layers=this.layers,this.add(c);let l=new wt(Hi,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==sa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},da=class extends Et{constructor(e,t,n,r,s,a,o,c,l,h){super(e=e!==void 0?e:[],t=t!==void 0?t:qi,n,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===pi?Ve:pn),this.texture=new da(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new It(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:0});s.uniforms.tEquirect.value=t;let a=new xe(r,s),o=t.minFilter;return t.minFilter===Qs&&(t.minFilter=an),new ol(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Fo=new A,Yp=new A,Zp=new Le,An=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fo.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(Fo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new mn,Gs=new A,$i=class{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,a=new An){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],h=r[5],u=r[6],d=r[7],p=r[8],m=r[9],y=r[10],f=r[11],_=r[12],g=r[13],v=r[14],x=r[15];if(n[0].setComponents(c-s,d-l,f-p,x-_).normalize(),n[1].setComponents(c+s,d+l,f+p,x+_).normalize(),n[2].setComponents(c+a,d+h,f+m,x+g).normalize(),n[3].setComponents(c-a,d-h,f-m,x-g).normalize(),n[4].setComponents(c-o,d-u,f-y,x-v).normalize(),t===Ji)n[5].setComponents(c+o,d+u,f+y,x+v).normalize();else{if(t!==sa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,y,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gs.x=r.normal.x>0?e.max.x:e.min.x,Gs.y=r.normal.y>0?e.max.y:e.min.y,Gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xu(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jp(i,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),n.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let s=n.get(r);s&&(i.deleteBuffer(s.buffer),n.delete(r))},update:function(r,s){if(r.isGLBufferAttribute){let o=n.get(r);return void((!o||o.version<r.version)&&n.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let a=n.get(r);if(a===void 0)n.set(r,function(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer(),p;if(i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback(),l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=i.HALF_FLOAT}else p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else{if(!(l instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);p=i.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}(r,s));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,l){let h=c.array,u=c._updateRange,d=c.updateRanges;if(i.bindBuffer(l,o),u.count===-1&&d.length===0&&i.bufferSubData(l,0,h),d.length!==0){for(let p=0,m=d.length;p<m;p++){let y=d[p];t?i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count):i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h.subarray(y.start,y.start+y.count))}c.clearUpdateRanges()}u.count!==-1&&(t?i.bufferSubData(l,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):i.bufferSubData(l,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),c.onUploadCallback()})(a.buffer,r,s),a.version=r.version}}}}var pt=class i extends Ze{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,h=c+1,u=e/o,d=t/c,p=[],m=[],y=[],f=[];for(let _=0;_<h;_++){let g=_*d-a;for(let v=0;v<l;v++){let x=v*u-s;m.push(x,-g,0),y.push(0,0,1),f.push(v/o),f.push(1-_/c)}}for(let _=0;_<c;_++)for(let g=0;g<o;g++){let v=g+l*_,x=g+l*(_+1),E=g+1+l*(_+1),M=g+1+l*_;p.push(v,x,M),p.push(x,E,M)}this.setIndex(p),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Re={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},ue={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},un={basic:{uniforms:bt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:bt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:bt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:bt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:bt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:bt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:bt([ue.points,ue.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:bt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:bt([ue.common,ue.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:bt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:bt([ue.sprite,ue.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:bt([ue.common,ue.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:bt([ue.lights,ue.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};un.physical={uniforms:bt([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Vs={r:0,b:0,g:0};function Kp(i,e,t,n,r,s,a){let o=new Ee(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function m(y,f){y.getRGB(Vs,Wu(i)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(y,f=1){o.set(y),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,m(o,h)},render:function(y,f){let _=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(o,h):g&&g.isColor&&(m(g,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Ca)?(l===void 0&&(l=new xe(new It(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ki(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=We.getTransfer(g.colorSpace)!==je,u===g&&d===g.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new xe(new pt(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ki(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=We.getTransfer(g.colorSpace)!==je,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=g,d=g.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}}}function $p(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=p(null),l=c,h=!1;function u(E){return n.isWebGL2?i.bindVertexArray(E):s.bindVertexArrayOES(E)}function d(E){return n.isWebGL2?i.deleteVertexArray(E):s.deleteVertexArrayOES(E)}function p(E){let M=[],w=[],L=[];for(let P=0;P<r;P++)M[P]=0,w[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:w,attributeDivisors:L,object:E,attributes:{},index:null}}function m(){let E=l.newAttributes;for(let M=0,w=E.length;M<w;M++)E[M]=0}function y(E){f(E,0)}function f(E,M){let w=l.newAttributes,L=l.enabledAttributes,P=l.attributeDivisors;w[E]=1,L[E]===0&&(i.enableVertexAttribArray(E),L[E]=1),P[E]!==M&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](E,M),P[E]=M)}function _(){let E=l.newAttributes,M=l.enabledAttributes;for(let w=0,L=M.length;w<L;w++)M[w]!==E[w]&&(i.disableVertexAttribArray(w),M[w]=0)}function g(E,M,w,L,P,U,k){k===!0?i.vertexAttribIPointer(E,M,w,P,U):i.vertexAttribPointer(E,M,w,L,P,U)}function v(){x(),h=!0,l!==c&&(l=c,u(l.object))}function x(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(E,M,w,L,P){let U=!1;if(a){let k=function(R,z,H){let Q=H.wireframe===!0,oe=o[R.id];oe===void 0&&(oe={},o[R.id]=oe);let V=oe[z.id];V===void 0&&(V={},oe[z.id]=V);let j=V[Q];return j===void 0&&(j=p(n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()),V[Q]=j),j}(L,w,M);l!==k&&(l=k,u(l.object)),U=function(R,z,H,Q){let oe=l.attributes,V=z.attributes,j=0,K=H.getAttributes();for(let G in K)if(K[G].location>=0){let Z=oe[G],ce=V[G];if(ce===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor)),Z===void 0||Z.attribute!==ce||ce&&Z.data!==ce.data)return!0;j++}return l.attributesNum!==j||l.index!==Q}(E,L,w,P),U&&function(R,z,H,Q){let oe={},V=z.attributes,j=0,K=H.getAttributes();for(let G in K)if(K[G].location>=0){let Z=V[G];Z===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor));let ce={};ce.attribute=Z,Z&&Z.data&&(ce.data=Z.data),oe[G]=ce,j++}l.attributes=oe,l.attributesNum=j,l.index=Q}(E,L,w,P)}else{let k=M.wireframe===!0;l.geometry===L.id&&l.program===w.id&&l.wireframe===k||(l.geometry=L.id,l.program=w.id,l.wireframe=k,U=!0)}P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(U||h)&&(h=!1,function(k,R,z,H){if(n.isWebGL2===!1&&(k.isInstancedMesh||H.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let Q=H.attributes,oe=z.getAttributes(),V=R.defaultAttributeValues;for(let j in oe){let K=oe[j];if(K.location>=0){let G=Q[j];if(G===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(G=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(G=k.instanceColor)),G!==void 0){let Z=G.normalized,ce=G.itemSize,T=t.get(G);if(T===void 0)continue;let b=T.buffer,D=T.type,W=T.bytesPerElement,I=n.isWebGL2===!0&&(D===i.INT||D===i.UNSIGNED_INT||G.gpuType===Du);if(G.isInterleavedBufferAttribute){let X=G.data,N=X.stride,O=G.offset;if(X.isInstancedInterleavedBuffer){for(let B=0;B<K.locationSize;B++)f(K.location+B,X.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let B=0;B<K.locationSize;B++)y(K.location+B);i.bindBuffer(i.ARRAY_BUFFER,b);for(let B=0;B<K.locationSize;B++)g(K.location+B,ce/K.locationSize,D,Z,N*W,(O+ce/K.locationSize*B)*W,I)}else{if(G.isInstancedBufferAttribute){for(let X=0;X<K.locationSize;X++)f(K.location+X,G.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let X=0;X<K.locationSize;X++)y(K.location+X);i.bindBuffer(i.ARRAY_BUFFER,b);for(let X=0;X<K.locationSize;X++)g(K.location+X,ce/K.locationSize,D,Z,ce*W,ce/K.locationSize*X*W,I)}}else if(V!==void 0){let Z=V[j];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(K.location,Z);break;case 3:i.vertexAttrib3fv(K.location,Z);break;case 4:i.vertexAttrib4fv(K.location,Z);break;default:i.vertexAttrib1fv(K.location,Z)}}}}_()}(E,M,w,L),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))},reset:v,resetDefaultState:x,dispose:function(){v();for(let E in o){let M=o[E];for(let w in M){let L=M[w];for(let P in L)d(L[P].object),delete L[P];delete M[w]}delete o[E]}},releaseStatesOfGeometry:function(E){if(o[E.id]===void 0)return;let M=o[E.id];for(let w in M){let L=M[w];for(let P in L)d(L[P].object),delete L[P];delete M[w]}delete o[E.id]},releaseStatesOfProgram:function(E){for(let M in o){let w=o[M];if(w[E.id]===void 0)continue;let L=w[E.id];for(let P in L)d(L[P].object),delete L[P];delete w[E.id]}},initAttributes:m,enableAttribute:y,disableUnusedAttributes:_}}function Qp(i,e,t,n){let r=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){i.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let l,h;if(r)l=i,h="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",l===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[h](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<c;h++)this.render(a[h],o[h]);else{l.multiDrawArraysWEBGL(s,a,0,o,0,c);let h=0;for(let u=0;u<c;u++)h+=o[u];t.update(h,s,1)}}}function ef(i,e,t){let n;function r(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),l=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=u>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:g&&v,maxSamples:s?i.getParameter(i.MAX_SAMPLES):0}}function tf(i){let e=this,t=null,n=0,r=!1,s=!1,a=new An,o=new Le,c={value:null,needsUpdate:!1};function l(h,u,d,p){let m=h!==null?h.length:0,y=null;if(m!==0){if(y=c.value,p!==!0||y===null){let f=d+4*m,_=u.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<f)&&(y=new Float32Array(f));for(let g=0,v=d;g!==m;++g,v+=4)a.copy(h[g]).applyMatrix4(_,o),a.normal.toArray(y,v),y[v+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,y=h.clipShadows,f=i.get(h);if(!r||p===null||p.length===0||s&&!y)s?l(null):function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let _=s?0:n,g=4*_,v=f.clippingState||null;c.value=v,v=l(p,u,g,d);for(let x=0;x!==g;++x)v[x]=t[x];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}}}function nf(i){let e=new WeakMap;function t(r,s){return s===$o?r.mapping=qi:s===Qo&&(r.mapping=Yi),r}function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===$o||s===Qo){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new ll(a.height/2);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var pa=class extends Vr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=[.125,.215,.35,.446,.526,.582],Dr=20,Bo=new pa,tu=new Ee,zo=null,ko=0,Ho=0,si=(1+Math.sqrt(5))/2,Gi=1/si,nu=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,si,Gi),new A(0,si,-Gi),new A(Gi,0,si),new A(-Gi,0,si),new A(si,Gi,0),new A(-si,Gi,0)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zo,ko,Ho),e.scissorTest=!1,Ws(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:kr,format:dn,colorSpace:Rn,depthBuffer:!1},r=iu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],c=[],l=[],h=a,u=a-4+1+eu.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let m=1/p;d>a-4?m=eu[d-a+4-1]:d===0&&(m=0),l.push(m);let y=1/(p-2),f=-y,_=1+y,g=[f,f,_,f,_,_,f,f,_,_,f,_],v=6,x=6,E=3,M=2,w=1,L=new Float32Array(E*x*v),P=new Float32Array(M*x*v),U=new Float32Array(w*x*v);for(let R=0;R<v;R++){let z=R%3*2/3-1,H=R>2?0:-1,Q=[z,H,0,z+2/3,H,0,z+2/3,H+1,0,z,H,0,z+2/3,H+1,0,z,H+1,0];L.set(Q,E*x*R),P.set(g,M*x*R);let oe=[R,R,R,R,R,R];U.set(oe,w*x*R)}let k=new Ze;k.setAttribute("position",new _t(L,E)),k.setAttribute("uv",new _t(P,M)),k.setAttribute("faceIndex",new _t(U,w)),o.push(k),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}}(s)),this._blurMaterial=function(a,o,c){let l=new Float32Array(Dr),h=new A(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ec(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return r}_compileMaterial(e){let t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,Bo)}_sceneToCubeUV(e,t,n,r){let s=new wt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,h=c.toneMapping;c.getClearColor(tu),c.toneMapping=Vn,c.autoClear=!1;let u=new gn({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),d=new xe(new It,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(tu),p=!0);for(let y=0;y<6;y++){let f=y%3;f===0?(s.up.set(0,a[y],0),s.lookAt(o[y],0,0)):f===1?(s.up.set(0,0,a[y]),s.lookAt(0,o[y],0)):(s.up.set(0,a[y],0),s.lookAt(0,0,o[y]));let _=this._cubeSize;Ws(r,f*_,y>2?_:0,_,_),c.setRenderTarget(r),p&&c.render(d,s),c.render(e,s)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===qi||e.mapping===Yi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ws(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Bo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nu[(r-1)%nu.length];this._blur(e,r-1,r,s,a)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new xe(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,y=isFinite(s)?1+Math.floor(3*m):Dr;y>Dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],_=0;for(let x=0;x<Dr;++x){let E=x/m,M=Math.exp(-E*E/2);f.push(M),x===0?_+=M:x<y&&(_+=2*M)}for(let x=0;x<f.length;x++)f[x]=f[x]/_;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let v=this._sizeLods[r];Ws(t,3*v*(r>g-4?r-g+4:0),4*(this._cubeSize-v),3*v,2*v),c.setRenderTarget(t),c.render(h,Bo)}};function iu(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function ru(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function su(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ec(){return`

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
	`}function rf(i){let e=new WeakMap,t=null;function n(r){let s=r.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===$o||s===Qo,o=s===qi||s===Yi;if(a||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new fa(i)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(a&&c&&c.height>0||o&&c&&function(l){let h=0,u=6;for(let d=0;d<u;d++)l[d]!==void 0&&h++;return h===u}(c)){t===null&&(t=new fa(i));let l=a?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,l),r.addEventListener("dispose",n),l.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function sf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function af(i,e,t,n){let r={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);for(let u in l.morphAttributes){let d=l.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}l.removeEventListener("dispose",a),delete r[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let y=h.array;d=h.version;for(let f=0,_=y.length;f<_;f+=3){let g=y[f+0],v=y[f+1],x=y[f+2];l.push(g,v,v,x,x,g)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let f=0,_=y.length/3-1;f<_;f+=3){let g=f+0,v=f+1,x=f+2;l.push(g,v,v,x,x,g)}}}let p=new(Gu(l)?ua:ha)(l,1);p.version=d;let m=s.get(c);m&&e.remove(m),s.set(c,p)}return{get:function(c,l){return r[l.id]===!0||(l.addEventListener("dispose",a),r[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let u in l)e.update(l[u],i.ARRAY_BUFFER);let h=c.morphAttributes;for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],i.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function of(i,e,t,n){let r=n.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,l){i.drawElements(s,l,a,c*o),t.update(l,s,1)},this.renderInstances=function(c,l,h){if(h===0)return;let u,d;if(r)u=i,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,l,a,c*o,h),t.update(l,s,h)},this.renderMultiDraw=function(c,l,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(c[d]/o,l[d]);else{u.multiDrawElementsWEBGL(s,l,0,a,c,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];t.update(d,s,1)}}}function lf(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function cf(i,e){return i[0]-e[0]}function hf(i,e){return Math.abs(e[1])-Math.abs(i[1])}function uf(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,a=new st,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,l,h){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,m=s.get(l);if(m===void 0||m.count!==p){let z=function(){k.dispose(),s.delete(l),l.removeEventListener("dispose",z)};m!==void 0&&m.texture.dispose();let _=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],E=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],w=0;_===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let L=l.attributes.position.count*w,P=1;L>e.maxTextureSize&&(P=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let U=new Float32Array(L*P*4*p),k=new la(U,L,P,p);k.type=Gn,k.needsUpdate=!0;let R=4*w;for(let H=0;H<p;H++){let Q=x[H],oe=E[H],V=M[H],j=L*P*4*H;for(let K=0;K<Q.count;K++){let G=K*R;_===!0&&(a.fromBufferAttribute(Q,K),U[j+G+0]=a.x,U[j+G+1]=a.y,U[j+G+2]=a.z,U[j+G+3]=0),g===!0&&(a.fromBufferAttribute(oe,K),U[j+G+4]=a.x,U[j+G+5]=a.y,U[j+G+6]=a.z,U[j+G+7]=0),v===!0&&(a.fromBufferAttribute(V,K),U[j+G+8]=a.x,U[j+G+9]=a.y,U[j+G+10]=a.z,U[j+G+11]=V.itemSize===4?a.w:1)}}m={count:p,texture:k,size:new le(L,P)},s.set(l,m),l.addEventListener("dispose",z)}let y=0;for(let _=0;_<u.length;_++)y+=u[_];let f=l.morphTargetsRelative?1:1-y;h.getUniforms().setValue(i,"morphTargetBaseInfluence",f),h.getUniforms().setValue(i,"morphTargetInfluences",u),h.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{let d=u===void 0?0:u.length,p=n[l.id];if(p===void 0||p.length!==d){p=[];for(let g=0;g<d;g++)p[g]=[g,0];n[l.id]=p}for(let g=0;g<d;g++){let v=p[g];v[0]=g,v[1]=u[g]}p.sort(hf);for(let g=0;g<8;g++)g<d&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(cf);let m=l.morphAttributes.position,y=l.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let v=o[g],x=v[0],E=v[1];x!==Number.MAX_SAFE_INTEGER&&E?(m&&l.getAttribute("morphTarget"+g)!==m[x]&&l.setAttribute("morphTarget"+g,m[x]),y&&l.getAttribute("morphNormal"+g)!==y[x]&&l.setAttribute("morphNormal"+g,y[x]),r[g]=E,f+=E):(m&&l.hasAttribute("morphTarget"+g)===!0&&l.deleteAttribute("morphTarget"+g),y&&l.hasAttribute("morphNormal"+g)===!0&&l.deleteAttribute("morphNormal"+g),r[g]=0)}let _=l.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}}}function df(i,e,t,n){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(r.get(l)!==o&&(e.update(l),r.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return l},dispose:function(){r=new WeakMap}}}var ma=class extends Et{constructor(e,t,n,r,s,a,o,c,l,h){if((h=h!==void 0?h:di)!==di&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===di&&(n=Hn),n===void 0&&h===Zi&&(n=ui),super(null,r,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:St,this.minFilter=c!==void 0?c:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ju=new Et,qu=new ma(1,1);qu.compareFunction=515;var Yu=new la,Zu=new al,Ju=new da,au=[],ou=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=au[r];if(s===void 0&&(s=new Float32Array(r),au[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ff(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;i.uniform2fv(this.addr,e),lt(t,e)}}function mf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ot(t,e))return;i.uniform3fv(this.addr,e),lt(t,e)}}function gf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;i.uniform4fv(this.addr,e),lt(t,e)}}function vf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),lt(t,n)}}function yf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),lt(t,n)}}function _f(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),lt(t,e)}else{if(ot(t,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),lt(t,n)}}function xf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;i.uniform2iv(this.addr,e),lt(t,e)}}function bf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ot(t,e))return;i.uniform3iv(this.addr,e),lt(t,e)}}function Sf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;i.uniform4iv(this.addr,e),lt(t,e)}}function wf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ef(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ot(t,e))return;i.uniform2uiv(this.addr,e),lt(t,e)}}function Tf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ot(t,e))return;i.uniform3uiv(this.addr,e),lt(t,e)}}function Af(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ot(t,e))return;i.uniform4uiv(this.addr,e),lt(t,e)}}function Rf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?qu:ju;t.setTexture2D(e||s,r)}function Cf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Zu,r)}function Pf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ju,r)}function Lf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Yu,r)}function If(i,e){i.uniform1fv(this.addr,e)}function Uf(i,e){let t=ir(e,this.size,2);i.uniform2fv(this.addr,t)}function Df(i,e){let t=ir(e,this.size,3);i.uniform3fv(this.addr,t)}function Nf(i,e){let t=ir(e,this.size,4);i.uniform4fv(this.addr,t)}function Of(i,e){let t=ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ff(i,e){let t=ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bf(i,e){let t=ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zf(i,e){i.uniform1iv(this.addr,e)}function kf(i,e){i.uniform2iv(this.addr,e)}function Hf(i,e){i.uniform3iv(this.addr,e)}function Gf(i,e){i.uniform4iv(this.addr,e)}function Vf(i,e){i.uniform1uiv(this.addr,e)}function Wf(i,e){i.uniform2uiv(this.addr,e)}function Xf(i,e){i.uniform3uiv(this.addr,e)}function jf(i,e){i.uniform4uiv(this.addr,e)}function qf(i,e,t){let n=this.cache,r=e.length,s=La(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ju,s[a])}function Yf(i,e,t){let n=this.cache,r=e.length,s=La(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Zu,s[a])}function Zf(i,e,t){let n=this.cache,r=e.length,s=La(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ju,s[a])}function Jf(i,e,t){let n=this.cache,r=e.length,s=La(t,r);ot(n,s)||(i.uniform1iv(this.addr,s),lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Yu,s[a])}var cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(r){switch(r){case 5126:return pf;case 35664:return ff;case 35665:return mf;case 35666:return gf;case 35674:return vf;case 35675:return yf;case 35676:return _f;case 5124:case 35670:return xf;case 35667:case 35671:return Mf;case 35668:case 35672:return bf;case 35669:case 35673:return Sf;case 5125:return wf;case 36294:return Ef;case 36295:return Tf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}}(t.type)}},hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(r){switch(r){case 5126:return If;case 35664:return Uf;case 35665:return Df;case 35666:return Nf;case 35674:return Of;case 35675:return Ff;case 35676:return Bf;case 5124:case 35670:return zf;case 35667:case 35671:return kf;case 35668:case 35672:return Hf;case 35669:case 35673:return Gf;case 5125:return Vf;case 36294:return Wf;case 36295:return Xf;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return qf;case 35679:case 36299:case 36307:return Yf;case 35680:case 36300:case 36308:case 36293:return Zf;case 36289:case 36303:case 36311:case 36292:return Jf}}(t.type)}},ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function uu(i,e){i.seq.push(e),i.map[e.id]=e}function Kf(i,e,t){let n=i.name,r=n.length;for(Go.lastIndex=0;;){let s=Go.exec(n),a=Go.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===r){uu(t,l===void 0?new cl(o,i,e):new hl(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new ul(o),uu(t,h)),t=h}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r);Kf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function du(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $f=37297,Qf=0;function pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===c?">":" "} ${m}: ${l[p]}`)}return h.join(`
`)}(i.getShaderSource(e),a)}return r}function em(i,e){let t=function(n){let r=We.getPrimaries(We.workingColorSpace),s=We.getPrimaries(n),a;switch(r===s?a="":r===ra&&s===ia?a="LinearDisplayP3ToLinearSRGB":r===ia&&s===ra&&(a="LinearSRGBToLinearDisplayP3"),n){case Rn:case Pa:return[a,"LinearTransferOETF"];case Ve:case Ql:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}}(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function tm(i,e){let t;switch(e){case Ep:t="Linear";break;case Tp:t="Reinhard";break;case Ap:t="OptimizedCineon";break;case Kl:t="ACESFilmic";break;case Cp:t="AgX";break;case Rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Vi(i){return i!==""}function fu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(nm,rm)}var im=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function rm(i,e){let t=Re[e];if(t===void 0){let n=im.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return dl(t)}var sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(i){return i.replace(sm,am)}function am(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vu(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function om(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=function(R){let z="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Lu?z="SHADOWMAP_TYPE_PCF":R.shadowMapType===Jl?z="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===Tn&&(z="SHADOWMAP_TYPE_VSM"),z}(t),l=function(R){let z="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case qi:case Yi:z="ENVMAP_TYPE_CUBE";break;case Ca:z="ENVMAP_TYPE_CUBE_UV"}return z}(t),h=function(R){let z="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===Yi&&(z="ENVMAP_MODE_REFRACTION"),z}(t),u=function(R){let z="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Iu:z="ENVMAP_BLENDING_MULTIPLY";break;case Sp:z="ENVMAP_BLENDING_MIX";break;case wp:z="ENVMAP_BLENDING_ADD"}return z}(t),d=function(R){let z=R.envMapCubeUVHeight;if(z===null)return null;let H=Math.log2(z)-2,Q=1/z;return{texelWidth:1/(3*Math.max(Math.pow(2,H),112)),texelHeight:Q,maxMip:H}}(t),p=t.isWebGL2?"":function(R){return[R.extensionDerivatives||R.envMapCubeUVHeight||R.bumpMap||R.normalMapTangentSpace||R.clearcoatNormalMap||R.flatShading||R.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(R.extensionFragDepth||R.logarithmicDepthBuffer)&&R.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",R.extensionDrawBuffers&&R.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(R.extensionShaderTextureLOD||R.envMap||R.transmission)&&R.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vi).join(`
`)}(t),m=function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Vi).join(`
`)}(t),y=function(R){let z=[];for(let H in R){let Q=R[H];Q!==!1&&z.push("#define "+H+" "+Q)}return z.join(`
`)}(s),f=r.createProgram(),_,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Vi).join(`
`),_.length>0&&(_+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Vi).join(`
`),g.length>0&&(g+=`
`)):(_=[vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vi).join(`
`),g=[p,vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Re.tonemapping_pars_fragment:"",t.toneMapping!==Vn?tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,em("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vi).join(`
`)),a=dl(a),a=fu(a,t),a=mu(a,t),o=dl(o),o=fu(o,t),o=mu(o,t),a=gu(a),o=gu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+_+a,E=v+g+o,M=du(r,r.VERTEX_SHADER,x),w=du(r,r.FRAGMENT_SHADER,E);function L(R){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(f).trim(),H=r.getShaderInfoLog(M).trim(),Q=r.getShaderInfoLog(w).trim(),oe=!0,V=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,f,M,w);else{let j=pu(r,M,"vertex"),K=pu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+j+`
`+K)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):H!==""&&Q!==""||(V=!1);V&&(R.diagnostics={runnable:oe,programLog:z,vertexShader:{log:H,prefix:_},fragmentShader:{log:Q,prefix:g}})}r.deleteShader(M),r.deleteShader(w),P=new ji(r,f),U=function(z,H){let Q={},oe=z.getProgramParameter(H,z.ACTIVE_ATTRIBUTES);for(let V=0;V<oe;V++){let j=z.getActiveAttrib(H,V),K=j.name,G=1;j.type===z.FLOAT_MAT2&&(G=2),j.type===z.FLOAT_MAT3&&(G=3),j.type===z.FLOAT_MAT4&&(G=4),Q[K]={type:j.type,location:z.getAttribLocation(H,K),locationSize:G}}return Q}(r,f)}let P,U;r.attachShader(f,M),r.attachShader(f,w),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return P===void 0&&L(this),P},this.getAttributes=function(){return U===void 0&&L(this),U};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(f,$f)),k},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qf++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=w,this}var lm=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fl(e),t.set(e,n)),n}},fl=class{constructor(e){this.id=lm++,this.code=e,this.usedTimes=0}};function cm(i,e,t,n,r,s,a){let o=new Gr,c=new pl,l=[],h=r.isWebGL2,u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,_,g,v,x){let E=v.fog,M=x.geometry,w=f.isMeshStandardMaterial?v.environment:null,L=(f.isMeshStandardMaterial?t:e).get(f.envMap||w),P=L&&L.mapping===Ca?L.image.height:null,U=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let k=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,R=k!==void 0?k.length:0,z,H,Q,oe,V=0;if(M.morphAttributes.position!==void 0&&(V=1),M.morphAttributes.normal!==void 0&&(V=2),M.morphAttributes.color!==void 0&&(V=3),U){let mt=un[U];z=mt.vertexShader,H=mt.fragmentShader}else z=f.vertexShader,H=f.fragmentShader,c.update(f),Q=c.getVertexShaderID(f),oe=c.getFragmentShaderID(f);let j=i.getRenderTarget(),K=x.isInstancedMesh===!0,G=x.isBatchedMesh===!0,Z=!!f.map,ce=!!f.matcap,T=!!L,b=!!f.aoMap,D=!!f.lightMap,W=!!f.bumpMap,I=!!f.normalMap,X=!!f.displacementMap,N=!!f.emissiveMap,O=!!f.metalnessMap,B=!!f.roughnessMap,$=f.anisotropy>0,ee=f.clearcoat>0,S=f.iridescence>0,re=f.sheen>0,q=f.transmission>0,Y=$&&!!f.anisotropyMap,se=ee&&!!f.clearcoatMap,de=ee&&!!f.clearcoatNormalMap,fe=ee&&!!f.clearcoatRoughnessMap,me=S&&!!f.iridescenceMap,we=S&&!!f.iridescenceThicknessMap,ge=re&&!!f.sheenColorMap,ve=re&&!!f.sheenRoughnessMap,Ce=!!f.specularMap,ct=!!f.specularColorMap,_e=!!f.specularIntensityMap,Be=q&&!!f.transmissionMap,Ue=q&&!!f.thicknessMap,ps=!!f.gradientMap,Ei=!!f.alphaMap,fs=f.alphaTest>0,Ht=!!f.alphaHash,Nt=!!f.extensions,Ti=!!M.attributes.uv1,te=!!M.attributes.uv2,ms=!!M.attributes.uv3,xr=Vn;return f.toneMapped&&(j!==null&&j.isXRRenderTarget!==!0||(xr=i.toneMapping)),{isWebGL2:h,shaderID:U,shaderType:f.type,shaderName:f.name,vertexShader:z,fragmentShader:H,defines:f.defines,customVertexShaderID:Q,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:G,instancing:K,instancingColor:K&&x.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Rn,map:Z,matcap:ce,envMap:T,envMapMode:T&&L.mapping,envMapCubeUVHeight:P,aoMap:b,lightMap:D,bumpMap:W,normalMap:I,displacementMap:d&&X,emissiveMap:N,normalMapObjectSpace:I&&f.normalMapType===1,normalMapTangentSpace:I&&f.normalMapType===0,metalnessMap:O,roughnessMap:B,anisotropy:$,anisotropyMap:Y,clearcoat:ee,clearcoatMap:se,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,iridescence:S,iridescenceMap:me,iridescenceThicknessMap:we,sheen:re,sheenColorMap:ge,sheenRoughnessMap:ve,specularMap:Ce,specularColorMap:ct,specularIntensityMap:_e,transmission:q,transmissionMap:Be,thicknessMap:Ue,gradientMap:ps,opaque:f.transparent===!1&&f.blending===1,alphaMap:Ei,alphaTest:fs,alphaHash:Ht,combine:f.combine,mapUv:Z&&y(f.map.channel),aoMapUv:b&&y(f.aoMap.channel),lightMapUv:D&&y(f.lightMap.channel),bumpMapUv:W&&y(f.bumpMap.channel),normalMapUv:I&&y(f.normalMap.channel),displacementMapUv:X&&y(f.displacementMap.channel),emissiveMapUv:N&&y(f.emissiveMap.channel),metalnessMapUv:O&&y(f.metalnessMap.channel),roughnessMapUv:B&&y(f.roughnessMap.channel),anisotropyMapUv:Y&&y(f.anisotropyMap.channel),clearcoatMapUv:se&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:de&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:we&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:ve&&y(f.sheenRoughnessMap.channel),specularMapUv:Ce&&y(f.specularMap.channel),specularColorMapUv:ct&&y(f.specularColorMap.channel),specularIntensityMapUv:_e&&y(f.specularIntensityMap.channel),transmissionMapUv:Be&&y(f.transmissionMap.channel),thicknessMapUv:Ue&&y(f.thicknessMap.channel),alphaMapUv:Ei&&y(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(I||$),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:Ti,vertexUv2s:te,vertexUv3s:ms,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(Z||Ei),fog:!!E,useFog:f.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:x.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:V,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:xr,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Z&&f.map.isVideoTexture===!0&&We.getTransfer(f.map.colorSpace)===je,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Lt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Nt&&f.extensions.derivatives===!0,extensionFragDepth:Nt&&f.extensions.fragDepth===!0,extensionDrawBuffers:Nt&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Nt&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Nt&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)_.push(g),_.push(f.defines[g]);return f.isRawShaderMaterial===!1&&(function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}(_,f),function(g,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),g.push(o.mask)}(_,f),_.push(i.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=m[f.type],g;if(_){let v=un[_];g=qp.clone(v.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,_){let g;for(let v=0,x=l.length;v<x;v++){let E=l[v];if(E.cacheKey===_){g=E,++g.usedTimes;break}}return g===void 0&&(g=new om(i,_,f,s),l.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let _=l.indexOf(f);l[_]=l[l.length-1],l.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:l,dispose:function(){c.dispose()}}}function hm(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function um(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _u(){let i=[],e=0,t=[],n=[],r=[];function s(a,o,c,l,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||um),n.length>1&&n.sort(o||yu),r.length>1&&r.sort(o||yu)}}}function dm(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new _u,i.set(e,[r])):t>=n.length?(r=new _u,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function pm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ee};break;case"SpotLight":t={position:new A,direction:new A,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new A,halfWidth:new A,halfHeight:new A}}return i[e.id]=t,t}}}var fm=0;function mm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gm(i,e){let t=new pm,n=function(){let c={};return{get:function(l){if(c[l.id]!==void 0)return c[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return c[l.id]=h,h}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new A);let s=new A,a=new Ae,o=new Ae;return{setup:function(c,l){let h=0,u=0,d=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let p=0,m=0,y=0,f=0,_=0,g=0,v=0,x=0,E=0,M=0,w=0;c.sort(mm);let L=l===!0?Math.PI:1;for(let U=0,k=c.length;U<k;U++){let R=c[U],z=R.color,H=R.intensity,Q=R.distance,oe=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*H*L,u+=z.g*H*L,d+=z.b*H*L;else if(R.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(R.sh.coefficients[V],H);w++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity*L),R.castShadow){let j=R.shadow,K=n.get(R);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,r.directionalShadow[p]=K,r.directionalShadowMap[p]=oe,r.directionalShadowMatrix[p]=R.shadow.matrix,g++}r.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(z).multiplyScalar(H*L),V.distance=Q,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,r.spot[y]=V;let j=R.shadow;if(R.map&&(r.spotLightMap[E]=R.map,E++,j.updateMatrices(R),R.castShadow&&M++),r.spotLightMatrix[y]=j.matrix,R.castShadow){let K=n.get(R);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,r.spotShadow[y]=K,r.spotShadowMap[y]=oe,x++}y++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(z).multiplyScalar(H),V.halfWidth.set(.5*R.width,0,0),V.halfHeight.set(0,.5*R.height,0),r.rectArea[f]=V,f++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity*L),V.distance=R.distance,V.decay=R.decay,R.castShadow){let j=R.shadow,K=n.get(R);K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,r.pointShadow[m]=K,r.pointShadowMap[m]=oe,r.pointShadowMatrix[m]=R.shadow.matrix,v++}r.point[m]=V,m++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(H*L),V.groundColor.copy(R.groundColor).multiplyScalar(H*L),r.hemi[_]=V,_++}}f>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ue.LTC_FLOAT_1,r.rectAreaLTC2=ue.LTC_FLOAT_2):(r.rectAreaLTC1=ue.LTC_HALF_1,r.rectAreaLTC2=ue.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ue.LTC_FLOAT_1,r.rectAreaLTC2=ue.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ue.LTC_HALF_1,r.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=u,r.ambient[2]=d;let P=r.hash;P.directionalLength===p&&P.pointLength===m&&P.spotLength===y&&P.rectAreaLength===f&&P.hemiLength===_&&P.numDirectionalShadows===g&&P.numPointShadows===v&&P.numSpotShadows===x&&P.numSpotMaps===E&&P.numLightProbes===w||(r.directional.length=p,r.spot.length=y,r.rectArea.length=f,r.point.length=m,r.hemi.length=_,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=x,r.spotShadowMap.length=x,r.directionalShadowMatrix.length=g,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=x+E-M,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=w,P.directionalLength=p,P.pointLength=m,P.spotLength=y,P.rectAreaLength=f,P.hemiLength=_,P.numDirectionalShadows=g,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=E,P.numLightProbes=w,r.version=fm++)},setupView:function(c,l){let h=0,u=0,d=0,p=0,m=0,y=l.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let g=c[f];if(g.isDirectionalLight){let v=r.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),h++}else if(g.isSpotLight){let v=r.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(y),d++}else if(g.isRectAreaLight){let v=r.rectArea[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),o.identity(),a.copy(g.matrixWorld),a.premultiply(y),o.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let v=r.point[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(y),u++}else if(g.isHemisphereLight){let v=r.hemi[m];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(y),m++}}},state:r}}function xu(i,e){let t=new gm(i,e),n=[],r=[];return{init:function(){n.length=0,r.length=0},state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){r.push(s)}}}function vm(i,e){let t=new WeakMap;return{get:function(n,r=0){let s=t.get(n),a;return s===void 0?(a=new xu(i,e),t.set(n,[a])):r>=s.length?(a=new xu(i,e),s.push(a)):a=s[r],a},dispose:function(){t=new WeakMap}}}var ml=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ym(i,e,t){let n=new $i,r=new le,s=new le,a=new st,o=new ml({depthPacking:3201}),c=new gl,l={},h=t.maxTextureSize,u={[Xn]:Lt,[Lt]:Xn,2:2},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new xe(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let _=this.type;function g(M,w){let L=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Cn(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,L,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,L,p,y,null)}function v(M,w,L,P){let U=null,k=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)U=k;else if(U=L.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let R=U.uuid,z=w.uuid,H=l[R];H===void 0&&(H={},l[R]=H);let Q=H[z];Q===void 0&&(Q=U.clone(),H[z]=Q,w.addEventListener("dispose",E)),U=Q}return U.visible=w.visible,U.wireframe=w.wireframe,U.side=P===Tn?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:u[w.side],U.alphaMap=w.alphaMap,U.alphaTest=w.alphaTest,U.map=w.map,U.clipShadows=w.clipShadows,U.clippingPlanes=w.clippingPlanes,U.clipIntersection=w.clipIntersection,U.displacementMap=w.displacementMap,U.displacementScale=w.displacementScale,U.displacementBias=w.displacementBias,U.wireframeLinewidth=w.wireframeLinewidth,U.linewidth=w.linewidth,L.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(i.properties.get(U).light=L),U}function x(M,w,L,P,U){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Tn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let R=e.update(M),z=M.material;if(Array.isArray(z)){let H=R.groups;for(let Q=0,oe=H.length;Q<oe;Q++){let V=H[Q],j=z[V.materialIndex];if(j&&j.visible){let K=v(M,j,P,U);M.onBeforeShadow(i,M,w,L,R,K,V),i.renderBufferDirect(L,null,R,K,M,V),M.onAfterShadow(i,M,w,L,R,K,V)}}}else if(z.visible){let H=v(M,z,P,U);M.onBeforeShadow(i,M,w,L,R,H,null),i.renderBufferDirect(L,null,R,H,M,null),M.onAfterShadow(i,M,w,L,R,H,null)}}let k=M.children;for(let R=0,z=k.length;R<z;R++)x(k[R],w,L,P,U)}function E(M){M.target.removeEventListener("dispose",E);for(let w in l){let L=l[w],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}this.render=function(M,w,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let P=i.getRenderTarget(),U=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),R=i.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=_!==Tn&&this.type===Tn,H=_===Tn&&this.type!==Tn;for(let Q=0,oe=M.length;Q<oe;Q++){let V=M[Q],j=V.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let K=j.getFrameExtents();if(r.multiply(K),s.copy(j.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,j.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,j.mapSize.y=s.y)),j.map===null||z===!0||H===!0){let Z=this.type!==Tn?{minFilter:St,magFilter:St}:{};j.map!==null&&j.map.dispose(),j.map=new Cn(r.x,r.y,Z),j.map.texture.name=V.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let G=j.getViewportCount();for(let Z=0;Z<G;Z++){let ce=j.getViewport(Z);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),R.viewport(a),j.updateMatrices(V,Z),n=j.getFrustum(),x(w,L,j.camera,V,this.type)}j.isPointLightShadow!==!0&&this.type===Tn&&g(j,L),j.needsUpdate=!1}_=this.type,f.needsUpdate=!1,i.setRenderTarget(P,U,k)}}function _m(i,e,t){let n=t.isWebGL2,r=new function(){let S=!1,re=new st,q=null,Y=new st(0,0,0,0);return{setMask:function(se){q===se||S||(i.colorMask(se,se,se,se),q=se)},setLocked:function(se){S=se},setClear:function(se,de,fe,me,we){we===!0&&(se*=me,de*=me,fe*=me),re.set(se,de,fe,me),Y.equals(re)===!1&&(i.clearColor(se,de,fe,me),Y.copy(re))},reset:function(){S=!1,q=null,Y.set(-1,0,0,0)}}},s=new function(){let S=!1,re=null,q=null,Y=null;return{setTest:function(se){se?W(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(se){re===se||S||(i.depthMask(se),re=se)},setFunc:function(se){if(q!==se){switch(se){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}q=se}},setLocked:function(se){S=se},setClear:function(se){Y!==se&&(i.clearDepth(se),Y=se)},reset:function(){S=!1,re=null,q=null,Y=null}}},a=new function(){let S=!1,re=null,q=null,Y=null,se=null,de=null,fe=null,me=null,we=null;return{setTest:function(ge){S||(ge?W(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(ge){re===ge||S||(i.stencilMask(ge),re=ge)},setFunc:function(ge,ve,Ce){q===ge&&Y===ve&&se===Ce||(i.stencilFunc(ge,ve,Ce),q=ge,Y=ve,se=Ce)},setOp:function(ge,ve,Ce){de===ge&&fe===ve&&me===Ce||(i.stencilOp(ge,ve,Ce),de=ge,fe=ve,me=Ce)},setLocked:function(ge){S=ge},setClear:function(ge){we!==ge&&(i.clearStencil(ge),we=ge)},reset:function(){S=!1,re=null,q=null,Y=null,se=null,de=null,fe=null,me=null,we=null}}},o=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],p=null,m=!1,y=null,f=null,_=null,g=null,v=null,x=null,E=null,M=new Ee(0,0,0),w=0,L=!1,P=null,U=null,k=null,R=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,oe=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(V)[1]),Q=oe>=1):V.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Q=oe>=2);let j=null,K={},G=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ce=new st().fromArray(G),T=new st().fromArray(Z);function b(S,re,q,Y){let se=new Uint8Array(4),de=i.createTexture();i.bindTexture(S,de),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<q;fe++)!n||S!==i.TEXTURE_3D&&S!==i.TEXTURE_2D_ARRAY?i.texImage2D(re+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage3D(re,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,se);return de}let D={};function W(S){l[S]!==!0&&(i.enable(S),l[S]=!0)}function I(S){l[S]!==!1&&(i.disable(S),l[S]=!1)}D[i.TEXTURE_2D]=b(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=b(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(D[i.TEXTURE_2D_ARRAY]=b(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=b(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),W(i.DEPTH_TEST),s.setFunc(3),B(!1),$(1),W(i.CULL_FACE),O(0);let X={[ai]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)X[103]=i.MIN,X[104]=i.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(X[103]=S.MIN_EXT,X[104]=S.MAX_EXT)}let N={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function O(S,re,q,Y,se,de,fe,me,we,ge){if(S!==0){if(m===!1&&(W(i.BLEND),m=!0),S===5)se=se||re,de=de||q,fe=fe||Y,re===f&&se===v||(i.blendEquationSeparate(X[re],X[se]),f=re,v=se),q===_&&Y===g&&de===x&&fe===E||(i.blendFuncSeparate(N[q],N[Y],N[de],N[fe]),_=q,g=Y,x=de,E=fe),me.equals(M)!==!1&&we===w||(i.blendColor(me.r,me.g,me.b,we),M.copy(me),w=we),y=S,L=!1;else if(S!==y||ge!==L){if(f===ai&&v===ai||(i.blendEquation(i.FUNC_ADD),f=ai,v=ai),ge)switch(S){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,g=null,x=null,E=null,M.set(0,0,0),w=0,y=S,L=ge}}else m===!0&&(I(i.BLEND),m=!1)}function B(S){P!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),P=S)}function $(S){S!==0?(W(i.CULL_FACE),S!==U&&(S===1?i.cullFace(i.BACK):S===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),U=S}function ee(S,re,q){S?(W(i.POLYGON_OFFSET_FILL),R===re&&z===q||(i.polygonOffset(re,q),R=re,z=q)):I(i.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:a},enable:W,disable:I,bindFramebuffer:function(S,re){return h[S]!==re&&(i.bindFramebuffer(S,re),h[S]=re,n&&(S===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),S===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re)),!0)},drawBuffers:function(S,re){let q=d,Y=!1;if(S)if(q=u.get(re),q===void 0&&(q=[],u.set(re,q)),S.isWebGLMultipleRenderTargets){let se=S.texture;if(q.length!==se.length||q[0]!==i.COLOR_ATTACHMENT0){for(let de=0,fe=se.length;de<fe;de++)q[de]=i.COLOR_ATTACHMENT0+de;q.length=se.length,Y=!0}}else q[0]!==i.COLOR_ATTACHMENT0&&(q[0]=i.COLOR_ATTACHMENT0,Y=!0);else q[0]!==i.BACK&&(q[0]=i.BACK,Y=!0);Y&&(t.isWebGL2?i.drawBuffers(q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(q))},useProgram:function(S){return p!==S&&(i.useProgram(S),p=S,!0)},setBlending:O,setMaterial:function(S,re){S.side===2?I(i.CULL_FACE):W(i.CULL_FACE);let q=S.side===Lt;re&&(q=!q),B(q),S.blending===1&&S.transparent===!1?O(0):O(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),r.setMask(S.colorWrite);let Y=S.stencilWrite;a.setTest(Y),Y&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),ee(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:$,setLineWidth:function(S){S!==k&&(Q&&i.lineWidth(S),k=S)},setPolygonOffset:ee,setScissorTest:function(S){S?W(i.SCISSOR_TEST):I(i.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=i.TEXTURE0+H-1),j!==S&&(i.activeTexture(S),j=S)},bindTexture:function(S,re,q){q===void 0&&(q=j===null?i.TEXTURE0+H-1:j);let Y=K[q];Y===void 0&&(Y={type:void 0,texture:void 0},K[q]=Y),Y.type===S&&Y.texture===re||(j!==q&&(i.activeTexture(q),j=q),i.bindTexture(S,re||D[S]),Y.type=S,Y.texture=re)},unbindTexture:function(){let S=K[j];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,re){let q=c.get(re);q===void 0&&(q=new WeakMap,c.set(re,q));let Y=q.get(S);Y===void 0&&(Y=i.getUniformBlockIndex(re,S.name),q.set(S,Y))},uniformBlockBinding:function(S,re){let q=c.get(re).get(S);o.get(re)!==q&&(i.uniformBlockBinding(re,q,S.__bindingPointIndex),o.set(re,q))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){ce.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),ce.copy(S))},viewport:function(S){T.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),T.copy(S))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},j=null,K={},h={},u=new WeakMap,d=[],p=null,m=!1,y=null,f=null,_=null,g=null,v=null,x=null,E=null,M=new Ee(0,0,0),w=0,L=!1,P=null,U=null,k=null,R=null,z=null,ce.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}}}function xm(i,e,t,n,r,s,a){let o=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,b){return p?new OffscreenCanvas(T,b):Hr("canvas")}function y(T,b,D,W){let I=1;if((T.width>W||T.height>W)&&(I=W/Math.max(T.width,T.height)),I<1||b===!0){if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let X=b?rl:Math.floor,N=X(I*T.width),O=X(I*T.height);u===void 0&&(u=m(N,O));let B=D?m(N,O):u;return B.width=N,B.height=O,B.getContext("2d").drawImage(T,0,0,N,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+N+"x"+O+")."),B}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T}return T}function f(T){return Fh(T.width)&&Fh(T.height)}function _(T,b){return T.generateMipmaps&&b&&T.minFilter!==St&&T.minFilter!==an}function g(T){i.generateMipmap(T)}function v(T,b,D,W,I=!1){if(o===!1)return b;if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=b;if(b===i.RED&&(D===i.FLOAT&&(X=i.R32F),D===i.HALF_FLOAT&&(X=i.R16F),D===i.UNSIGNED_BYTE&&(X=i.R8)),b===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(X=i.R8UI),D===i.UNSIGNED_SHORT&&(X=i.R16UI),D===i.UNSIGNED_INT&&(X=i.R32UI),D===i.BYTE&&(X=i.R8I),D===i.SHORT&&(X=i.R16I),D===i.INT&&(X=i.R32I)),b===i.RG&&(D===i.FLOAT&&(X=i.RG32F),D===i.HALF_FLOAT&&(X=i.RG16F),D===i.UNSIGNED_BYTE&&(X=i.RG8)),b===i.RGBA){let N=I?na:We.getTransfer(W);D===i.FLOAT&&(X=i.RGBA32F),D===i.HALF_FLOAT&&(X=i.RGBA16F),D===i.UNSIGNED_BYTE&&(X=N===je?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return X!==i.R16F&&X!==i.R32F&&X!==i.RG16F&&X!==i.RG32F&&X!==i.RGBA16F&&X!==i.RGBA32F||e.get("EXT_color_buffer_float"),X}function x(T,b,D){return _(T,D)===!0||T.isFramebufferTexture&&T.minFilter!==St&&T.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){return T===St||T===ah||T===po?i.NEAREST:i.LINEAR}function M(T){let b=T.target;b.removeEventListener("dispose",M),function(D){let W=n.get(D);if(W.__webglInit===void 0)return;let I=D.source,X=d.get(I);if(X){let N=X[W.__cacheKey];N.usedTimes--,N.usedTimes===0&&L(D),Object.keys(X).length===0&&d.delete(I)}n.remove(D)}(b),b.isVideoTexture&&h.delete(b)}function w(T){let b=T.target;b.removeEventListener("dispose",w),function(D){let W=D.texture,I=n.get(D),X=n.get(W);if(X.__webglTexture!==void 0&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(I.__webglFramebuffer[N]))for(let O=0;O<I.__webglFramebuffer[N].length;O++)i.deleteFramebuffer(I.__webglFramebuffer[N][O]);else i.deleteFramebuffer(I.__webglFramebuffer[N]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[N])}else{if(Array.isArray(I.__webglFramebuffer))for(let N=0;N<I.__webglFramebuffer.length;N++)i.deleteFramebuffer(I.__webglFramebuffer[N]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let N=0;N<I.__webglColorRenderbuffer.length;N++)I.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[N]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}if(D.isWebGLMultipleRenderTargets)for(let N=0,O=W.length;N<O;N++){let B=n.get(W[N]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(W[N])}n.remove(W),n.remove(D)}(b)}function L(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let D=T.source;delete d.get(D)[b.__cacheKey],a.memory.textures--}let P=0;function U(T,b){let D=n.get(T);if(T.isVideoTexture&&function(W){let I=a.render.frame;h.get(W)!==I&&(h.set(W,I),W.update())}(T),T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(W.complete!==!1)return void oe(D,T,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+b)}let k={[el]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},R={[St]:i.NEAREST,[ah]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Pp]:i.LINEAR_MIPMAP_NEAREST,[Qs]:i.LINEAR_MIPMAP_LINEAR},z={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function H(T,b,D){if(D?(i.texParameteri(T,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,k[b.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,R[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,R[b.minFilter])):(i.texParameteri(T,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(T,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),b.wrapS===on&&b.wrapT===on||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(T,i.TEXTURE_MAG_FILTER,E(b.magFilter)),i.texParameteri(T,i.TEXTURE_MIN_FILTER,E(b.minFilter)),b.minFilter!==St&&b.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,z[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let W=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===St||b.minFilter!==po&&b.minFilter!==Qs||b.type===Gn&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===kr&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function Q(T,b){let D=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",M));let W=b.source,I=d.get(W);I===void 0&&(I={},d.set(W,I));let X=function(N){let O=[];return O.push(N.wrapS),O.push(N.wrapT),O.push(N.wrapR||0),O.push(N.magFilter),O.push(N.minFilter),O.push(N.anisotropy),O.push(N.internalFormat),O.push(N.format),O.push(N.type),O.push(N.generateMipmaps),O.push(N.premultiplyAlpha),O.push(N.flipY),O.push(N.unpackAlignment),O.push(N.colorSpace),O.join()}(b);if(X!==T.__cacheKey){I[X]===void 0&&(I[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),I[X].usedTimes++;let N=I[T.__cacheKey];N!==void 0&&(I[T.__cacheKey].usedTimes--,N.usedTimes===0&&L(b)),T.__cacheKey=X,T.__webglTexture=I[X].texture}return D}function oe(T,b,D){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);let I=Q(T,b),X=b.source;t.bindTexture(W,T.__webglTexture,i.TEXTURE0+D);let N=n.get(X);if(X.version!==N.__version||I===!0){t.activeTexture(i.TEXTURE0+D);let O=We.getPrimaries(We.workingColorSpace),B=b.colorSpace===pn?null:We.getPrimaries(b.colorSpace),$=b.colorSpace===pn||O===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ee=function(ve){return!o&&(ve.wrapS!==on||ve.wrapT!==on||ve.minFilter!==St&&ve.minFilter!==an)}(b)&&f(b.image)===!1,S=y(b.image,ee,!1,r.maxTextureSize);S=ce(b,S);let re=f(S)||o,q=s.convert(b.format,b.colorSpace),Y,se=s.convert(b.type),de=v(b.internalFormat,q,se,b.colorSpace,b.isVideoTexture);H(W,b,re);let fe=b.mipmaps,me=o&&b.isVideoTexture!==!0&&de!==ku,we=N.__version===void 0||I===!0,ge=x(b,S,re);if(b.isDepthTexture)de=i.DEPTH_COMPONENT,o?de=b.type===Gn?i.DEPTH_COMPONENT32F:b.type===Hn?i.DEPTH_COMPONENT24:b.type===ui?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT16:b.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===di&&de===i.DEPTH_COMPONENT&&b.type!==$l&&b.type!==Hn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Hn,se=s.convert(b.type)),b.format===Zi&&de===i.DEPTH_COMPONENT&&(de=i.DEPTH_STENCIL,b.type!==ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=ui,se=s.convert(b.type))),we&&(me?t.texStorage2D(i.TEXTURE_2D,1,de,S.width,S.height):t.texImage2D(i.TEXTURE_2D,0,de,S.width,S.height,0,q,se,null));else if(b.isDataTexture)if(fe.length>0&&re){me&&we&&t.texStorage2D(i.TEXTURE_2D,ge,de,fe[0].width,fe[0].height);for(let ve=0,Ce=fe.length;ve<Ce;ve++)Y=fe[ve],me?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Y.width,Y.height,q,se,Y.data):t.texImage2D(i.TEXTURE_2D,ve,de,Y.width,Y.height,0,q,se,Y.data);b.generateMipmaps=!1}else me?(we&&t.texStorage2D(i.TEXTURE_2D,ge,de,S.width,S.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,se,S.data)):t.texImage2D(i.TEXTURE_2D,0,de,S.width,S.height,0,q,se,S.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,de,fe[0].width,fe[0].height,S.depth);for(let ve=0,Ce=fe.length;ve<Ce;ve++)Y=fe[ve],b.format!==dn?q!==null?me?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Y.width,Y.height,S.depth,q,Y.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,de,Y.width,Y.height,S.depth,0,Y.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Y.width,Y.height,S.depth,q,se,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,de,Y.width,Y.height,S.depth,0,q,se,Y.data)}else{me&&we&&t.texStorage2D(i.TEXTURE_2D,ge,de,fe[0].width,fe[0].height);for(let ve=0,Ce=fe.length;ve<Ce;ve++)Y=fe[ve],b.format!==dn?q!==null?me?t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Y.width,Y.height,q,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,de,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Y.width,Y.height,q,se,Y.data):t.texImage2D(i.TEXTURE_2D,ve,de,Y.width,Y.height,0,q,se,Y.data)}else if(b.isDataArrayTexture)me?(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,de,S.width,S.height,S.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,q,se,S.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,S.width,S.height,S.depth,0,q,se,S.data);else if(b.isData3DTexture)me?(we&&t.texStorage3D(i.TEXTURE_3D,ge,de,S.width,S.height,S.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,q,se,S.data)):t.texImage3D(i.TEXTURE_3D,0,de,S.width,S.height,S.depth,0,q,se,S.data);else if(b.isFramebufferTexture){if(we)if(me)t.texStorage2D(i.TEXTURE_2D,ge,de,S.width,S.height);else{let ve=S.width,Ce=S.height;for(let ct=0;ct<ge;ct++)t.texImage2D(i.TEXTURE_2D,ct,de,ve,Ce,0,q,se,null),ve>>=1,Ce>>=1}}else if(fe.length>0&&re){me&&we&&t.texStorage2D(i.TEXTURE_2D,ge,de,fe[0].width,fe[0].height);for(let ve=0,Ce=fe.length;ve<Ce;ve++)Y=fe[ve],me?t.texSubImage2D(i.TEXTURE_2D,ve,0,0,q,se,Y):t.texImage2D(i.TEXTURE_2D,ve,de,q,se,Y);b.generateMipmaps=!1}else me?(we&&t.texStorage2D(i.TEXTURE_2D,ge,de,S.width,S.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,q,se,S)):t.texImage2D(i.TEXTURE_2D,0,de,q,se,S);_(b,re)&&g(W),N.__version=X.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function V(T,b,D,W,I,X){let N=s.convert(D.format,D.colorSpace),O=s.convert(D.type),B=v(D.internalFormat,N,O,D.colorSpace);if(!n.get(b).__hasExternalTextures){let $=Math.max(1,b.width>>X),ee=Math.max(1,b.height>>X);I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?t.texImage3D(I,X,B,$,ee,b.depth,0,N,O,null):t.texImage2D(I,X,B,$,ee,0,N,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Z(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,I,n.get(D).__webglTexture,0,G(b)):(I===i.TEXTURE_2D||I>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,I,n.get(D).__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(T,b,D){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer&&!b.stencilBuffer){let W=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(D||Z(b)){let I=b.depthTexture;I&&I.isDepthTexture&&(I.type===Gn?W=i.DEPTH_COMPONENT32F:I.type===Hn&&(W=i.DEPTH_COMPONENT24));let X=G(b);Z(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,W,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,X,W,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,W,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,T)}else if(b.depthBuffer&&b.stencilBuffer){let W=G(b);D&&Z(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,i.DEPTH24_STENCIL8,b.width,b.height):Z(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,T)}else{let W=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let I=0;I<W.length;I++){let X=W[I],N=s.convert(X.format,X.colorSpace),O=s.convert(X.type),B=v(X.internalFormat,N,O,X.colorSpace),$=G(b);D&&Z(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,B,b.width,b.height):Z(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,B,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,B,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(T){let b=n.get(T),D=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(W,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,W),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(I.depthTexture).__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);let X=n.get(I.depthTexture).__webglTexture,N=G(I);if(I.depthTexture.format===di)Z(I)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else{if(I.depthTexture.format!==Zi)throw new Error("Unknown depthTexture format");Z(I)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0)}})(b.__webglFramebuffer,T)}else if(D){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]=i.createRenderbuffer(),j(b.__webglDepthbuffer[W],T,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),j(b.__webglDepthbuffer,T,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(T){return Math.min(r.maxSamples,T.samples)}function Z(T){let b=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ce(T,b){let D=T.colorSpace,W=T.format,I=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===nl||D!==Rn&&D!==pn&&(We.getTransfer(D)===je?o===!1?e.has("EXT_sRGB")===!0&&W===dn?(T.format=nl,T.minFilter=an,T.generateMipmaps=!1):b=aa.sRGBToLinear(b):W===dn&&I===hi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),b}this.allocateTextureUnit=function(){let T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T},this.resetTextureUnits=function(){P=0},this.setTexture2D=U,this.setTexture2DArray=function(T,b){let D=n.get(T);T.version>0&&D.__version!==T.version?oe(D,T,b):t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+b)},this.setTexture3D=function(T,b){let D=n.get(T);T.version>0&&D.__version!==T.version?oe(D,T,b):t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=function(T,b){let D=n.get(T);T.version>0&&D.__version!==T.version?function(W,I,X){if(I.image.length!==6)return;let N=Q(W,I),O=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+X);let B=n.get(O);if(O.version!==B.__version||N===!0){t.activeTexture(i.TEXTURE0+X);let $=We.getPrimaries(We.workingColorSpace),ee=I.colorSpace===pn?null:We.getPrimaries(I.colorSpace),S=I.colorSpace===pn||$===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let re=I.isCompressedTexture||I.image[0].isCompressedTexture,q=I.image[0]&&I.image[0].isDataTexture,Y=[];for(let _e=0;_e<6;_e++)Y[_e]=re||q?q?I.image[_e].image:I.image[_e]:y(I.image[_e],!1,!0,r.maxCubemapSize),Y[_e]=ce(I,Y[_e]);let se=Y[0],de=f(se)||o,fe=s.convert(I.format,I.colorSpace),me=s.convert(I.type),we=v(I.internalFormat,fe,me,I.colorSpace),ge=o&&I.isVideoTexture!==!0,ve=B.__version===void 0||N===!0,Ce,ct=x(I,se,de);if(H(i.TEXTURE_CUBE_MAP,I,de),re){ge&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,we,se.width,se.height);for(let _e=0;_e<6;_e++){Ce=Y[_e].mipmaps;for(let Be=0;Be<Ce.length;Be++){let Ue=Ce[Be];I.format!==dn?fe!==null?ge?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,Ue.width,Ue.height,fe,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,we,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,0,0,Ue.width,Ue.height,fe,me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be,we,Ue.width,Ue.height,0,fe,me,Ue.data)}}}else{Ce=I.mipmaps,ge&&ve&&(Ce.length>0&&ct++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,we,Y[0].width,Y[0].height));for(let _e=0;_e<6;_e++)if(q){ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Y[_e].width,Y[_e].height,fe,me,Y[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,we,Y[_e].width,Y[_e].height,0,fe,me,Y[_e].data);for(let Be=0;Be<Ce.length;Be++){let Ue=Ce[Be].image[_e].image;ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,Ue.width,Ue.height,fe,me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,we,Ue.width,Ue.height,0,fe,me,Ue.data)}}else{ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,me,Y[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,we,fe,me,Y[_e]);for(let Be=0;Be<Ce.length;Be++){let Ue=Ce[Be];ge?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,0,0,fe,me,Ue.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be+1,we,fe,me,Ue.image[_e])}}}_(I,de)&&g(i.TEXTURE_CUBE_MAP),B.__version=O.version,I.onUpdate&&I.onUpdate(I)}W.__version=I.version}(D,T,b):t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+b)},this.rebindTextures=function(T,b,D){let W=n.get(T);b!==void 0&&V(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&K(T)},this.setupRenderTarget=function(T){let b=T.texture,D=n.get(T),W=n.get(b);T.addEventListener("dispose",w),T.isWebGLMultipleRenderTargets!==!0&&(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,a.memory.textures++);let I=T.isWebGLCubeRenderTarget===!0,X=T.isWebGLMultipleRenderTargets===!0,N=f(T)||o;if(I){D.__webglFramebuffer=[];for(let O=0;O<6;O++)if(o&&b.mipmaps&&b.mipmaps.length>0){D.__webglFramebuffer[O]=[];for(let B=0;B<b.mipmaps.length;B++)D.__webglFramebuffer[O][B]=i.createFramebuffer()}else D.__webglFramebuffer[O]=i.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){D.__webglFramebuffer=[];for(let O=0;O<b.mipmaps.length;O++)D.__webglFramebuffer[O]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(X)if(r.drawBuffers){let O=T.texture;for(let B=0,$=O.length;B<$;B++){let ee=n.get(O[B]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&Z(T)===!1){let O=X?b:[b];D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let B=0;B<O.length;B++){let $=O[B];D.__webglColorRenderbuffer[B]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[B]);let ee=s.convert($.format,$.colorSpace),S=s.convert($.type),re=v($.internalFormat,ee,S,$.colorSpace,T.isXRRenderTarget===!0),q=G(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,re,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,D.__webglColorRenderbuffer[B])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),j(D.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(I){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),H(i.TEXTURE_CUBE_MAP,b,N);for(let O=0;O<6;O++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let B=0;B<b.mipmaps.length;B++)V(D.__webglFramebuffer[O][B],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,B);else V(D.__webglFramebuffer[O],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);_(b,N)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){let O=T.texture;for(let B=0,$=O.length;B<$;B++){let ee=O[B],S=n.get(ee);t.bindTexture(i.TEXTURE_2D,S.__webglTexture),H(i.TEXTURE_2D,ee,N),V(D.__webglFramebuffer,T,ee,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,0),_(ee,N)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?O=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(O,W.__webglTexture),H(O,b,N),o&&b.mipmaps&&b.mipmaps.length>0)for(let B=0;B<b.mipmaps.length;B++)V(D.__webglFramebuffer[B],T,b,i.COLOR_ATTACHMENT0,O,B);else V(D.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,O,0);_(b,N)&&g(O),t.unbindTexture()}T.depthBuffer&&K(T)},this.updateRenderTargetMipmap=function(T){let b=f(T)||o,D=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let W=0,I=D.length;W<I;W++){let X=D[W];if(_(X,b)){let N=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,O=n.get(X).__webglTexture;t.bindTexture(N,O),g(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(o&&T.samples>0&&Z(T)===!1){let b=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],D=T.width,W=T.height,I=i.COLOR_BUFFER_BIT,X=[],N=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(T),B=T.isWebGLMultipleRenderTargets===!0;if(B)for(let $=0;$<b.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let $=0;$<b.length;$++){X.push(i.COLOR_ATTACHMENT0+$),T.depthBuffer&&X.push(N);let ee=O.__ignoreDepthValues!==void 0&&O.__ignoreDepthValues;if(ee===!1&&(T.depthBuffer&&(I|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&(I|=i.STENCIL_BUFFER_BIT)),B&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[$]),ee===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[N]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])),B){let S=n.get(b[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0)}i.blitFramebuffer(0,0,D,W,0,0,D,W,I,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),B)for(let $=0;$<b.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let ee=n.get(b[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=V,this.useMultisampledRTT=Z}function Mm(i,e,t){let n=t.isWebGL2;return{convert:function(r,s=""){let a,o=We.getTransfer(s);if(r===hi)return i.UNSIGNED_BYTE;if(r===Nu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ou)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===$l)return i.UNSIGNED_SHORT;if(r===Du)return i.INT;if(r===Hn)return i.UNSIGNED_INT;if(r===Gn)return i.FLOAT;if(r===kr)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===dn)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===di)return i.DEPTH_COMPONENT;if(r===Zi)return i.DEPTH_STENCIL;if(r===nl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===Fu)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===Bu)return i.RG_INTEGER;if(r===zu)return i.RGBA_INTEGER;if(r===fo||r===mo||r===go||r===vo)if(o===je){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(r===fo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===go)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(r===fo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===go)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===oh||r===lh||r===ch||r===hh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(r===oh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ch)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===ku)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===uh||r===dh){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(r===uh)return o===je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===dh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(r===ph||r===fh||r===mh||r===gh||r===vh||r===yh||r===_h||r===xh||r===Mh||r===bh||r===Sh||r===wh||r===Eh||r===Th){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(r===ph)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===fh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===mh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===_h)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Mh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Eh)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Th)return o===je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===yo||r===Ah||r===Rh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(r===yo)return o===je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ah)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Ch||r===Ph||r===Lh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(r===yo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ch)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ph)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===ui?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}}}var vl=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},et=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),_=this._getHandJoint(l,y);f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=f.radius),_.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yl=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,y=t.getContextAttributes(),f=null,_=null,g=[],v=[],x=new le,E=null,M=new wt;M.layers.enable(1),M.viewport=new st;let w=new wt;w.layers.enable(2),w.viewport=new st;let L=[M,w],P=new vl;P.layers.enable(1),P.layers.enable(2);let U=null,k=null;function R(G){let Z=v.indexOf(G.inputSource);if(Z===-1)return;let ce=g[Z];ce!==void 0&&(ce.update(G.inputSource,G.frame,l||a),ce.dispatchEvent({type:G.type,data:G.inputSource}))}function z(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",H);for(let G=0;G<g.length;G++){let Z=v[G];Z!==null&&(v[G]=null,g[G].disconnect(Z))}U=null,k=null,e.setRenderTarget(f),p=null,d=null,u=null,r=null,_=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function H(G){for(let Z=0;Z<G.removed.length;Z++){let ce=G.removed[Z],T=v.indexOf(ce);T>=0&&(v[T]=null,g[T].disconnect(ce))}for(let Z=0;Z<G.added.length;Z++){let ce=G.added[Z],T=v.indexOf(ce);if(T===-1){for(let D=0;D<g.length;D++){if(D>=v.length){v.push(ce),T=D;break}if(v[D]===null){v[D]=ce,T=D;break}}if(T===-1)break}let b=g[T];b&&b.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=g[G];return Z===void 0&&(Z=new Or,g[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=g[G];return Z===void 0&&(Z=new Or,g[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=g[G];return Z===void 0&&(Z=new Or,g[G]=Z),Z.getHandSpace()},this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",z),r.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Z={antialias:r.renderState.layers!==void 0||y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Z),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Cn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Z=null,ce=null,T=null;y.depth&&(T=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?Zi:di,ce=y.stencil?ui:Hn);let b={colorFormat:t.RGBA8,depthFormat:T,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(b),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Cn(d.textureWidth,d.textureHeight,{format:dn,type:hi,depthTexture:new ma(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=d.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),K.setContext(r),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let Q=new A,oe=new A;function V(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;P.near=w.near=M.near=G.near,P.far=w.far=M.far=G.far,U===P.near&&k===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,k=P.far);let Z=G.parent,ce=P.cameras;V(P,Z);for(let T=0;T<ce.length;T++)V(ce[T],Z);ce.length===2?function(T,b,D){Q.setFromMatrixPosition(b.matrixWorld),oe.setFromMatrixPosition(D.matrixWorld);let W=Q.distanceTo(oe),I=b.projectionMatrix.elements,X=D.projectionMatrix.elements,N=I[14]/(I[10]-1),O=I[14]/(I[10]+1),B=(I[9]+1)/I[5],$=(I[9]-1)/I[5],ee=(I[8]-1)/I[0],S=(X[8]+1)/X[0],re=N*ee,q=N*S,Y=W/(-ee+S),se=Y*-ee;b.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(se),T.translateZ(Y),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert();let de=N+Y,fe=O+Y,me=re-se,we=q+(W-se),ge=B*O/fe*de,ve=$*O/fe*de;T.projectionMatrix.makePerspective(me,we,ge,ve,de,fe),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}(P,M,w):P.projectionMatrix.copy(M.projectionMatrix),function(T,b,D){D===null?T.matrix.copy(b.matrixWorld):(T.matrix.copy(D.matrixWorld),T.matrix.invert(),T.matrix.multiply(b.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(b.projectionMatrix),T.projectionMatrixInverse.copy(b.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*il*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}(G,P,Z)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)};let j=null,K=new Xu;K.setAnimationLoop(function(G,Z){if(h=Z.getViewerPose(l||a),m=Z,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let T=!1;ce.length!==P.cameras.length&&(P.cameras.length=0,T=!0);for(let b=0;b<ce.length;b++){let D=ce[b],W=null;if(p!==null)W=p.getViewport(D);else{let X=u.getViewSubImage(d,D);W=X.viewport,b===0&&(e.setRenderTargetTextures(_,X.colorTexture,d.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(_))}let I=L[b];I===void 0&&(I=new wt,I.layers.enable(b),I.viewport=new st,L[b]=I),I.matrix.fromArray(D.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(D.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(W.x,W.y,W.width,W.height),b===0&&(P.matrix.copy(I.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),T===!0&&P.cameras.push(I)}}for(let ce=0;ce<g.length;ce++){let T=v[ce],b=g[ce];T!==null&&b!==void 0&&b.update(T,Z,l||a)}j&&j(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}),this.setAnimationLoop=function(G){j=G},this.dispose=function(){}}};function Sm(i,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function n(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Lt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Lt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let o=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Wu(i)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(r,s):s.isMeshToonMaterial?(n(r,s),function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)}(r,s)):s.isMeshPhongMaterial?(n(r,s),function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)}(r,s)):s.isMeshStandardMaterial?(n(r,s),function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),e.get(h).envMap&&(l.envMapIntensity.value=h.envMapIntensity)}(r,s),s.isMeshPhysicalMaterial&&function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Lt&&l.clearcoatNormalScale.value.negate())),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))}(r,s,c)):s.isMeshMatcapMaterial?(n(r,s),function(l,h){h.matcap&&(l.matcap.value=h.matcap)}(r,s)):s.isMeshDepthMaterial?n(r,s):s.isMeshDistanceMaterial?(n(r,s),function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far}(r,s)):s.isMeshNormalMaterial?n(r,s):s.isLineBasicMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))}(r,s),s.isLineDashedMaterial&&function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale}(r,s)):s.isPointsMaterial?function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)}(r,s,a,o):s.isSpriteMaterial?function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)}(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function wm(i,e,t,n){let r={},s={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(u,d,p,m){let y=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let _=m[f];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return m[f]=y,!0}else if(_.equals(y)===!1)return _.copy(y),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&(function(f){let _=f.uniforms,g=0,v=16;for(let E=0,M=_.length;E<M;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let L=0,P=w.length;L<P;L++){let U=w[L],k=Array.isArray(U.value)?U.value:[U.value];for(let R=0,z=k.length;R<z;R++){let H=l(k[R]),Q=g%v;Q!==0&&v-Q<H.boundary&&(g+=v-Q),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=g,g+=H.storage}}}let x=g%v;x>0&&(g+=v-x),f.__size=g,f.__cache={}}(u),p=function(f){let _=function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=_;let g=i.createBuffer(),v=f.__size,x=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,v,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,g),g}(u),r[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let y=e.render.frame;s[u.id]!==y&&(function(f){let _=r[f.id],g=f.uniforms,v=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let x=0,E=g.length;x<E;x++){let M=Array.isArray(g[x])?g[x]:[g[x]];for(let w=0,L=M.length;w<L;w++){let P=M[w];if(c(P,x,w,v)===!0){let U=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],R=0;for(let z=0;z<k.length;z++){let H=k[z],Q=l(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,U+R,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,R),R+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(u),s[u.id]=y)},dispose:function(){for(let u in r)i.deleteBuffer(r[u]);a=[],r={},s={}}}}var Wr=class{constructor(e={}){let{canvas:t=Ip(),context:n=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),y=null,f=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this._useLegacyLights=!1,this.toneMapping=Vn,this.toneMappingExposure=1;let v=this,x=!1,E=0,M=0,w=null,L=-1,P=null,U=new st,k=new st,R=null,z=new Ee(0),H=0,Q=t.width,oe=t.height,V=1,j=null,K=null,G=new st(0,0,Q,oe),Z=new st(0,0,Q,oe),ce=!1,T=new $i,b=!1,D=!1,W=null,I=new Ae,X=new le,N=new A,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function B(){return w===null?V:1}let $,ee,S,re,q,Y,se,de,fe,me,we,ge,ve,Ce,ct,_e,Be,Ue,ps,Ei,fs,Ht,Nt,Ti,te=n;function ms(C,J){for(let ne=0;ne<C.length;ne++){let ae=C[ne],ie=t.getContext(ae,J);if(ie!==null)return ie}return null}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zo}`),t.addEventListener("webglcontextlost",kc,!1),t.addEventListener("webglcontextrestored",Hc,!1),t.addEventListener("webglcontextcreationerror",Gc,!1),te===null){let J=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&J.shift(),te=ms(J,C),te===null)throw ms(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&te instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function xr(){$=new sf(te),ee=new ef(te,$,e),$.init(ee),Ht=new Mm(te,$,ee),S=new _m(te,$,ee),re=new lf(te),q=new hm,Y=new xm(te,$,S,q,ee,Ht,re),se=new nf(v),de=new rf(v),fe=new Jp(te,ee),Nt=new $p(te,$,fe,ee),me=new af(te,fe,re,Nt),we=new df(te,me,fe,re),ps=new uf(te,ee,Y),_e=new tf(q),ge=new cm(v,se,de,$,ee,Nt,_e),ve=new Sm(v,q),Ce=new dm,ct=new vm($,ee),Ue=new Kp(v,se,de,S,we,d,c),Be=new ym(v,we,ee),Ti=new wm(te,re,ee,S),Ei=new Qp(te,$,re,ee),fs=new of(te,$,re,ee),re.programs=ge.programs,v.capabilities=ee,v.extensions=$,v.properties=q,v.renderLists=Ce,v.shadowMap=Be,v.state=S,v.info=re}xr();let mt=new yl(v,te);function kc(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Hc(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=re.autoReset,J=Be.enabled,ne=Be.autoUpdate,ae=Be.needsUpdate,ie=Be.type;xr(),re.autoReset=C,Be.enabled=J,Be.autoUpdate=ne,Be.needsUpdate=ae,Be.type=ie}function Gc(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Vc(C){let J=C.target;J.removeEventListener("dispose",Vc),function(ne){(function(ae){let ie=q.get(ae).programs;ie!==void 0&&(ie.forEach(function(pe){ge.releaseProgram(pe)}),ae.isShaderMaterial&&ge.releaseShaderCache(ae))})(ne),q.remove(ne)}(J)}function Wc(C,J,ne){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Lt,C.needsUpdate=!0,vs(C,J,ne),C.side=Xn,C.needsUpdate=!0,vs(C,J,ne),C.side=2):vs(C,J,ne)}this.xr=mt,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let C=$.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(Q,oe,!1))},this.getSize=function(C){return C.set(Q,oe)},this.setSize=function(C,J,ne=!0){mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=C,oe=J,t.width=Math.floor(C*V),t.height=Math.floor(J*V),ne===!0&&(t.style.width=C+"px",t.style.height=J+"px"),this.setViewport(0,0,C,J))},this.getDrawingBufferSize=function(C){return C.set(Q*V,oe*V).floor()},this.setDrawingBufferSize=function(C,J,ne){Q=C,oe=J,V=ne,t.width=Math.floor(C*ne),t.height=Math.floor(J*ne),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(G)},this.setViewport=function(C,J,ne,ae){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,J,ne,ae),S.viewport(U.copy(G).multiplyScalar(V).floor())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,J,ne,ae){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,J,ne,ae),S.scissor(k.copy(Z).multiplyScalar(V).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){S.setScissorTest(ce=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(C=!0,J=!0,ne=!0){let ae=0;if(C){let ie=!1;if(w!==null){let pe=w.texture.format;ie=pe===zu||pe===Bu||pe===Fu}if(ie){let pe=w.texture.type,Me=pe===hi||pe===Hn||pe===$l||pe===ui||pe===Nu||pe===Ou,be=Ue.getClearColor(),Pe=Ue.getClearAlpha(),Ie=be.r,De=be.g,Oe=be.b;Me?(p[0]=Ie,p[1]=De,p[2]=Oe,p[3]=Pe,te.clearBufferuiv(te.COLOR,0,p)):(m[0]=Ie,m[1]=De,m[2]=Oe,m[3]=Pe,te.clearBufferiv(te.COLOR,0,m))}else ae|=te.COLOR_BUFFER_BIT}J&&(ae|=te.DEPTH_BUFFER_BIT),ne&&(ae|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",kc,!1),t.removeEventListener("webglcontextrestored",Hc,!1),t.removeEventListener("webglcontextcreationerror",Gc,!1),Ce.dispose(),ct.dispose(),q.dispose(),se.dispose(),de.dispose(),we.dispose(),Nt.dispose(),Ti.dispose(),ge.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Xc),mt.removeEventListener("sessionend",jc),W&&(W.dispose(),W=null),Kn.stop()},this.renderBufferDirect=function(C,J,ne,ae,ie,pe){J===null&&(J=O);let Me=ie.isMesh&&ie.matrixWorld.determinant()<0,be=function(at,Gt,Ct,Fe,ze){Gt.isScene!==!0&&(Gt=O),Y.resetTextureUnits();let Mr=Gt.fog,no=Fe.isMeshStandardMaterial?Gt.environment:null,lp=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Rn,ys=(Fe.isMeshStandardMaterial?de:se).get(Fe.envMap||no),cp=Fe.vertexColors===!0&&!!Ct.attributes.color&&Ct.attributes.color.itemSize===4,hp=!!Ct.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),up=!!Ct.morphAttributes.position,dp=!!Ct.morphAttributes.normal,pp=!!Ct.morphAttributes.color,$c=Vn;Fe.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||($c=v.toneMapping));let Qc=Ct.morphAttributes.position||Ct.morphAttributes.normal||Ct.morphAttributes.color,fp=Qc!==void 0?Qc.length:0,ke=q.get(Fe),mp=f.state.lights;if(b===!0&&(D===!0||at!==P)){let Vt=at===P&&Fe.id===L;_e.setState(Fe,at,Vt)}let Qt=!1;Fe.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==mp.state.version||ke.outputColorSpace!==lp||ze.isBatchedMesh&&ke.batching===!1?Qt=!0:ze.isBatchedMesh||ke.batching!==!0?ze.isInstancedMesh&&ke.instancing===!1?Qt=!0:ze.isInstancedMesh||ke.instancing!==!0?ze.isSkinnedMesh&&ke.skinning===!1?Qt=!0:ze.isSkinnedMesh||ke.skinning!==!0?ze.isInstancedMesh&&ke.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&ke.instancingColor===!1&&ze.instanceColor!==null||ke.envMap!==ys||Fe.fog===!0&&ke.fog!==Mr?Qt=!0:ke.numClippingPlanes===void 0||ke.numClippingPlanes===_e.numPlanes&&ke.numIntersection===_e.numIntersection?(ke.vertexAlphas!==cp||ke.vertexTangents!==hp||ke.morphTargets!==up||ke.morphNormals!==dp||ke.morphColors!==pp||ke.toneMapping!==$c||ee.isWebGL2===!0&&ke.morphTargetsCount!==fp)&&(Qt=!0):Qt=!0:Qt=!0:Qt=!0:Qt=!0:(Qt=!0,ke.__version=Fe.version);let Qn=ke.currentProgram;Qt===!0&&(Qn=vs(Fe,Gt,ze));let eh=!1,br=!1,io=!1,gt=Qn.getUniforms(),ei=ke.uniforms;if(S.useProgram(Qn.program)&&(eh=!0,br=!0,io=!0),Fe.id!==L&&(L=Fe.id,br=!0),eh||P!==at){gt.setValue(te,"projectionMatrix",at.projectionMatrix),gt.setValue(te,"viewMatrix",at.matrixWorldInverse);let Vt=gt.map.cameraPosition;Vt!==void 0&&Vt.setValue(te,N.setFromMatrixPosition(at.matrixWorld)),ee.logarithmicDepthBuffer&&gt.setValue(te,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&gt.setValue(te,"isOrthographic",at.isOrthographicCamera===!0),P!==at&&(P=at,br=!0,io=!0)}if(ze.isSkinnedMesh){gt.setOptional(te,ze,"bindMatrix"),gt.setOptional(te,ze,"bindMatrixInverse");let Vt=ze.skeleton;Vt&&(ee.floatVertexTextures?(Vt.boneTexture===null&&Vt.computeBoneTexture(),gt.setValue(te,"boneTexture",Vt.boneTexture,Y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ze.isBatchedMesh&&(gt.setOptional(te,ze,"batchingTexture"),gt.setValue(te,"batchingTexture",ze._matricesTexture,Y));let ro=Ct.morphAttributes;(ro.position!==void 0||ro.normal!==void 0||ro.color!==void 0&&ee.isWebGL2===!0)&&ps.update(ze,Ct,Qn),(br||ke.receiveShadow!==ze.receiveShadow)&&(ke.receiveShadow=ze.receiveShadow,gt.setValue(te,"receiveShadow",ze.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(ei.envMap.value=ys,ei.flipEnvMap.value=ys.isCubeTexture&&ys.isRenderTargetTexture===!1?-1:1),br&&(gt.setValue(te,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&(en=io,(hn=ei).ambientLightColor.needsUpdate=en,hn.lightProbe.needsUpdate=en,hn.directionalLights.needsUpdate=en,hn.directionalLightShadows.needsUpdate=en,hn.pointLights.needsUpdate=en,hn.pointLightShadows.needsUpdate=en,hn.spotLights.needsUpdate=en,hn.spotLightShadows.needsUpdate=en,hn.rectAreaLights.needsUpdate=en,hn.hemisphereLights.needsUpdate=en),Mr&&Fe.fog===!0&&ve.refreshFogUniforms(ei,Mr),ve.refreshMaterialUniforms(ei,Fe,V,oe,W),ji.upload(te,Jc(ke),ei,Y));var hn,en;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(ji.upload(te,Jc(ke),ei,Y),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&gt.setValue(te,"center",ze.center),gt.setValue(te,"modelViewMatrix",ze.modelViewMatrix),gt.setValue(te,"normalMatrix",ze.normalMatrix),gt.setValue(te,"modelMatrix",ze.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let Vt=Fe.uniformsGroups;for(let so=0,gp=Vt.length;so<gp;so++)if(ee.isWebGL2){let th=Vt[so];Ti.update(th,Qn),Ti.bind(th,Qn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qn}(C,J,ne,ae,ie);S.setMaterial(ae,Me);let Pe=ne.index,Ie=1;if(ae.wireframe===!0){if(Pe=me.getWireframeAttribute(ne),Pe===void 0)return;Ie=2}let De=ne.drawRange,Oe=ne.attributes.position,Ke=De.start*Ie,$t=(De.start+De.count)*Ie;pe!==null&&(Ke=Math.max(Ke,pe.start*Ie),$t=Math.min($t,(pe.start+pe.count)*Ie)),Pe!==null?(Ke=Math.max(Ke,0),$t=Math.min($t,Pe.count)):Oe!=null&&(Ke=Math.max(Ke,0),$t=Math.min($t,Oe.count));let _n=$t-Ke;if(_n<0||_n===1/0)return;let $n;Nt.setup(ie,ae,be,ne,Pe);let $e=Ei;if(Pe!==null&&($n=fe.get(Pe),$e=fs,$e.setIndex($n)),ie.isMesh)ae.wireframe===!0?(S.setLineWidth(ae.wireframeLinewidth*B()),$e.setMode(te.LINES)):$e.setMode(te.TRIANGLES);else if(ie.isLine){let at=ae.linewidth;at===void 0&&(at=1),S.setLineWidth(at*B()),ie.isLineSegments?$e.setMode(te.LINES):ie.isLineLoop?$e.setMode(te.LINE_LOOP):$e.setMode(te.LINE_STRIP)}else ie.isPoints?$e.setMode(te.POINTS):ie.isSprite&&$e.setMode(te.TRIANGLES);if(ie.isBatchedMesh)$e.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)$e.renderInstances(Ke,_n,ie.count);else if(ne.isInstancedBufferGeometry){let at=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Gt=Math.min(ne.instanceCount,at);$e.renderInstances(Ke,_n,Gt)}else $e.render(Ke,_n)},this.compile=function(C,J,ne=null){ne===null&&(ne=C),f=ct.get(ne),f.init(),g.push(f),ne.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(f.pushLight(ie),ie.castShadow&&f.pushShadow(ie))}),C!==ne&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(f.pushLight(ie),ie.castShadow&&f.pushShadow(ie))}),f.setupLights(v._useLegacyLights);let ae=new Set;return C.traverse(function(ie){let pe=ie.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let be=pe[Me];Wc(be,ne,ie),ae.add(be)}else Wc(pe,ne,ie),ae.add(pe)}),g.pop(),f=null,ae},this.compileAsync=function(C,J,ne=null){let ae=this.compile(C,J,ne);return new Promise(ie=>{function pe(){ae.forEach(function(Me){q.get(Me).currentProgram.isReady()&&ae.delete(Me)}),ae.size!==0?setTimeout(pe,10):ie(C)}$.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let to=null;function Xc(){Kn.stop()}function jc(){Kn.start()}let Kn=new Xu;function qc(C,J,ne,ae){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||T.intersectsSprite(C)){ae&&N.setFromMatrixPosition(C.matrixWorld).applyMatrix4(I);let pe=we.update(C),Me=C.material;Me.visible&&y.push(C,pe,Me,ne,N.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||T.intersectsObject(C))){let pe=we.update(C),Me=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),N.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),N.copy(pe.boundingSphere.center)),N.applyMatrix4(C.matrixWorld).applyMatrix4(I)),Array.isArray(Me)){let be=pe.groups;for(let Pe=0,Ie=be.length;Pe<Ie;Pe++){let De=be[Pe],Oe=Me[De.materialIndex];Oe&&Oe.visible&&y.push(C,pe,Oe,ne,N.z,De)}}else Me.visible&&y.push(C,pe,Me,ne,N.z,null)}}let ie=C.children;for(let pe=0,Me=ie.length;pe<Me;pe++)qc(ie[pe],J,ne,ae)}function Yc(C,J,ne,ae){let ie=C.opaque,pe=C.transmissive,Me=C.transparent;f.setupLightsView(ne),b===!0&&_e.setGlobalState(v.clippingPlanes,ne),pe.length>0&&function(be,Pe,Ie,De){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;let Ke=ee.isWebGL2;W===null&&(W=new Cn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?kr:hi,minFilter:Qs,samples:Ke?4:0})),v.getDrawingBufferSize(X),Ke?W.setSize(X.x,X.y):W.setSize(rl(X.x),rl(X.y));let $t=v.getRenderTarget();v.setRenderTarget(W),v.getClearColor(z),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear();let _n=v.toneMapping;v.toneMapping=Vn,gs(be,Ie,De),Y.updateMultisampleRenderTarget(W),Y.updateRenderTargetMipmap(W);let $n=!1;for(let $e=0,at=Pe.length;$e<at;$e++){let Gt=Pe[$e],Ct=Gt.object,Fe=Gt.geometry,ze=Gt.material,Mr=Gt.group;if(ze.side===2&&Ct.layers.test(De.layers)){let no=ze.side;ze.side=Lt,ze.needsUpdate=!0,Zc(Ct,Ie,De,Fe,ze,Mr),ze.side=no,ze.needsUpdate=!0,$n=!0}}$n===!0&&(Y.updateMultisampleRenderTarget(W),Y.updateRenderTargetMipmap(W)),v.setRenderTarget($t),v.setClearColor(z,H),v.toneMapping=_n}(ie,pe,J,ne),ae&&S.viewport(U.copy(ae)),ie.length>0&&gs(ie,J,ne),pe.length>0&&gs(pe,J,ne),Me.length>0&&gs(Me,J,ne),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function gs(C,J,ne){let ae=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,pe=C.length;ie<pe;ie++){let Me=C[ie],be=Me.object,Pe=Me.geometry,Ie=ae===null?Me.material:ae,De=Me.group;be.layers.test(ne.layers)&&Zc(be,J,ne,Pe,Ie,De)}}function Zc(C,J,ne,ae,ie,pe){C.onBeforeRender(v,J,ne,ae,ie,pe),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(v,J,ne,ae,C,pe),ie.transparent===!0&&ie.side===2&&ie.forceSinglePass===!1?(ie.side=Lt,ie.needsUpdate=!0,v.renderBufferDirect(ne,J,ae,ie,C,pe),ie.side=Xn,ie.needsUpdate=!0,v.renderBufferDirect(ne,J,ae,ie,C,pe),ie.side=2):v.renderBufferDirect(ne,J,ae,ie,C,pe),C.onAfterRender(v,J,ne,ae,ie,pe)}function vs(C,J,ne){J.isScene!==!0&&(J=O);let ae=q.get(C),ie=f.state.lights,pe=f.state.shadowsArray,Me=ie.state.version,be=ge.getParameters(C,ie.state,pe,J,ne),Pe=ge.getProgramCacheKey(be),Ie=ae.programs;ae.environment=C.isMeshStandardMaterial?J.environment:null,ae.fog=J.fog,ae.envMap=(C.isMeshStandardMaterial?de:se).get(C.envMap||ae.environment),Ie===void 0&&(C.addEventListener("dispose",Vc),Ie=new Map,ae.programs=Ie);let De=Ie.get(Pe);if(De!==void 0){if(ae.currentProgram===De&&ae.lightsStateVersion===Me)return Kc(C,be),De}else be.uniforms=ge.getUniforms(C),C.onBuild(ne,be,v),C.onBeforeCompile(be,v),De=ge.acquireProgram(be,Pe),Ie.set(Pe,De),ae.uniforms=be.uniforms;let Oe=ae.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Oe.clippingPlanes=_e.uniform),Kc(C,be),ae.needsLights=function(Ke){return Ke.isMeshLambertMaterial||Ke.isMeshToonMaterial||Ke.isMeshPhongMaterial||Ke.isMeshStandardMaterial||Ke.isShadowMaterial||Ke.isShaderMaterial&&Ke.lights===!0}(C),ae.lightsStateVersion=Me,ae.needsLights&&(Oe.ambientLightColor.value=ie.state.ambient,Oe.lightProbe.value=ie.state.probe,Oe.directionalLights.value=ie.state.directional,Oe.directionalLightShadows.value=ie.state.directionalShadow,Oe.spotLights.value=ie.state.spot,Oe.spotLightShadows.value=ie.state.spotShadow,Oe.rectAreaLights.value=ie.state.rectArea,Oe.ltc_1.value=ie.state.rectAreaLTC1,Oe.ltc_2.value=ie.state.rectAreaLTC2,Oe.pointLights.value=ie.state.point,Oe.pointLightShadows.value=ie.state.pointShadow,Oe.hemisphereLights.value=ie.state.hemi,Oe.directionalShadowMap.value=ie.state.directionalShadowMap,Oe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Oe.spotShadowMap.value=ie.state.spotShadowMap,Oe.spotLightMatrix.value=ie.state.spotLightMatrix,Oe.spotLightMap.value=ie.state.spotLightMap,Oe.pointShadowMap.value=ie.state.pointShadowMap,Oe.pointShadowMatrix.value=ie.state.pointShadowMatrix),ae.currentProgram=De,ae.uniformsList=null,De}function Jc(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=ji.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Kc(C,J){let ne=q.get(C);ne.outputColorSpace=J.outputColorSpace,ne.batching=J.batching,ne.instancing=J.instancing,ne.instancingColor=J.instancingColor,ne.skinning=J.skinning,ne.morphTargets=J.morphTargets,ne.morphNormals=J.morphNormals,ne.morphColors=J.morphColors,ne.morphTargetsCount=J.morphTargetsCount,ne.numClippingPlanes=J.numClippingPlanes,ne.numIntersection=J.numClipIntersection,ne.vertexAlphas=J.vertexAlphas,ne.vertexTangents=J.vertexTangents,ne.toneMapping=J.toneMapping}Kn.setAnimationLoop(function(C){to&&to(C)}),typeof self!="undefined"&&Kn.setContext(self),this.setAnimationLoop=function(C){to=C,mt.setAnimationLoop(C),C===null?Kn.stop():Kn.start()},mt.addEventListener("sessionstart",Xc),mt.addEventListener("sessionend",jc),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(x===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(J),J=mt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,J,w),f=ct.get(C,g.length),f.init(),g.push(f),I.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),T.setFromProjectionMatrix(I),D=this.localClippingEnabled,b=_e.init(this.clippingPlanes,D),y=Ce.get(C,_.length),y.init(),_.push(y),qc(C,J,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(j,K),this.info.render.frame++,b===!0&&_e.beginShadows();let ne=f.state.shadowsArray;if(Be.render(ne,C,J),b===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ue.render(y,C),f.setupLights(v._useLegacyLights),J.isArrayCamera){let ae=J.cameras;for(let ie=0,pe=ae.length;ie<pe;ie++){let Me=ae[ie];Yc(y,C,Me,Me.viewport)}}else Yc(y,C,J);w!==null&&(Y.updateMultisampleRenderTarget(w),Y.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(v,C,J),Nt.resetDefaultState(),L=-1,P=null,g.pop(),f=g.length>0?g[g.length-1]:null,_.pop(),y=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,J,ne){q.get(C.texture).__webglTexture=J,q.get(C.depthTexture).__webglTexture=ne;let ae=q.get(C);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=ne===void 0,ae.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,J){let ne=q.get(C);ne.__webglFramebuffer=J,ne.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,ne=0){w=C,E=J,M=ne;let ae=!0,ie=null,pe=!1,Me=!1;if(C){let be=q.get(C);be.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(te.FRAMEBUFFER,null),ae=!1):be.__webglFramebuffer===void 0?Y.setupRenderTarget(C):be.__hasExternalTextures&&Y.rebindTextures(C,q.get(C.texture).__webglTexture,q.get(C.depthTexture).__webglTexture);let Pe=C.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Ie=q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(ie=Array.isArray(Ie[J])?Ie[J][ne]:Ie[J],pe=!0):ie=ee.isWebGL2&&C.samples>0&&Y.useMultisampledRTT(C)===!1?q.get(C).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[ne]:Ie,U.copy(C.viewport),k.copy(C.scissor),R=C.scissorTest}else U.copy(G).multiplyScalar(V).floor(),k.copy(Z).multiplyScalar(V).floor(),R=ce;if(S.bindFramebuffer(te.FRAMEBUFFER,ie)&&ee.drawBuffers&&ae&&S.drawBuffers(C,ie),S.viewport(U),S.scissor(k),S.setScissorTest(R),pe){let be=q.get(C.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+J,be.__webglTexture,ne)}else if(Me){let be=q.get(C.texture),Pe=J||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,be.__webglTexture,ne||0,Pe)}L=-1},this.readRenderTargetPixels=function(C,J,ne,ae,ie,pe,Me){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me]),be){S.bindFramebuffer(te.FRAMEBUFFER,be);try{let Pe=C.texture,Ie=Pe.format,De=Pe.type;if(Ie!==dn&&Ht.convert(Ie)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Oe=De===kr&&($.has("EXT_color_buffer_half_float")||ee.isWebGL2&&$.has("EXT_color_buffer_float"));if(!(De===hi||Ht.convert(De)===te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)||De===Gn&&(ee.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float"))||Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=C.width-ae&&ne>=0&&ne<=C.height-ie&&te.readPixels(J,ne,ae,ie,Ht.convert(Ie),Ht.convert(De),pe)}finally{let Pe=w!==null?q.get(w).__webglFramebuffer:null;S.bindFramebuffer(te.FRAMEBUFFER,Pe)}}},this.copyFramebufferToTexture=function(C,J,ne=0){let ae=Math.pow(2,-ne),ie=Math.floor(J.image.width*ae),pe=Math.floor(J.image.height*ae);Y.setTexture2D(J,0),te.copyTexSubImage2D(te.TEXTURE_2D,ne,0,0,C.x,C.y,ie,pe),S.unbindTexture()},this.copyTextureToTexture=function(C,J,ne,ae=0){let ie=J.image.width,pe=J.image.height,Me=Ht.convert(ne.format),be=Ht.convert(ne.type);Y.setTexture2D(ne,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ne.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ne.unpackAlignment),J.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,ae,C.x,C.y,ie,pe,Me,be,J.image.data):J.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,ae,C.x,C.y,J.mipmaps[0].width,J.mipmaps[0].height,Me,J.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,ae,C.x,C.y,Me,be,J.image),ae===0&&ne.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(C,J,ne,ae,ie=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let pe=C.max.x-C.min.x+1,Me=C.max.y-C.min.y+1,be=C.max.z-C.min.z+1,Pe=Ht.convert(ae.format),Ie=Ht.convert(ae.type),De;if(ae.isData3DTexture)Y.setTexture3D(ae,0),De=te.TEXTURE_3D;else{if(!ae.isDataArrayTexture&&!ae.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Y.setTexture2DArray(ae,0),De=te.TEXTURE_2D_ARRAY}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ae.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ae.unpackAlignment);let Oe=te.getParameter(te.UNPACK_ROW_LENGTH),Ke=te.getParameter(te.UNPACK_IMAGE_HEIGHT),$t=te.getParameter(te.UNPACK_SKIP_PIXELS),_n=te.getParameter(te.UNPACK_SKIP_ROWS),$n=te.getParameter(te.UNPACK_SKIP_IMAGES),$e=ne.isCompressedTexture?ne.mipmaps[ie]:ne.image;te.pixelStorei(te.UNPACK_ROW_LENGTH,$e.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,$e.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,C.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,C.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,C.min.z),ne.isDataTexture||ne.isData3DTexture?te.texSubImage3D(De,ie,J.x,J.y,J.z,pe,Me,be,Pe,Ie,$e.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),te.compressedTexSubImage3D(De,ie,J.x,J.y,J.z,pe,Me,be,Pe,$e.data)):te.texSubImage3D(De,ie,J.x,J.y,J.z,pe,Me,be,Pe,Ie,$e),te.pixelStorei(te.UNPACK_ROW_LENGTH,Oe),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ke),te.pixelStorei(te.UNPACK_SKIP_PIXELS,$t),te.pixelStorei(te.UNPACK_SKIP_ROWS,_n),te.pixelStorei(te.UNPACK_SKIP_IMAGES,$n),ie===0&&ae.generateMipmaps&&te.generateMipmap(De),S.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?Y.setTextureCube(C,0):C.isData3DTexture?Y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Y.setTexture2DArray(C,0):Y.setTexture2D(C,0),S.unbindTexture()},this.resetState=function(){E=0,M=0,w=null,S.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ql?"display-p3":"srgb",t.unpackColorSpace=We.workingColorSpace===Pa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ve?pi:Hu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===pi?Ve:Rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},_l=class extends Wr{};_l.prototype.isWebGL1Renderer=!0;var ga=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Xg=new A;var jg=new A,qg=new A,Yg=new A,Zg=new le,Jg=new le,Kg=new Ae,$g=new A,Qg=new A,e0=new A,t0=new le,n0=new le,i0=new le;var r0=new A,s0=new A;var a0=new A,o0=new st,l0=new st,c0=new A,h0=new Ae,u0=new A,d0=new mn,p0=new Ae,f0=new fi;var m0=new Ae,g0=new Ae;var v0=new Ae,y0=new Ae;var _0=new fn,x0=new Ae,M0=new xe,b0=new mn;var xl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var S0=new Ae,w0=new Ae,E0=new Ae,T0=new Ae,A0=new $i,R0=new fn,C0=new mn,P0=new A,L0=new xl,I0=new xe;var U0=new A,D0=new A,N0=new Ae,O0=new fi,F0=new mn;var B0=new A,z0=new A;var k0=new Ae,H0=new fi,G0=new mn,V0=new A;var zt=class extends Et{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),o=n[r]-a,o<0)c=r+1;else{if(!(o>0)){l=r;break}l=r-1}if(r=l,n[r]===a)return r/(s-1);let h=n[r];return(r+(a-h)/(n[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new le:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,r=[],s=[],a=[],o=new A,c=new Ae;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new A)}s[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(dt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xr=class extends jt{constructor(e=0,t=0,n=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new le,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends Xr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return i+e*s+t*a+n*(a*s)}}}var Xs=new A,Vo=new tc,Wo=new tc,Xo=new tc,gi=class extends jt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=r[(l-1)%s]:(Xs.subVectors(r[0],r[1]).add(r[0]),o=Xs);let u=r[l%s],d=r[(l+1)%s];if(this.closed||l+2<s?c=r[(l+2)%s]:(Xs.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),Vo.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,m,y,f),Wo.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,m,y,f),Xo.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,m,y,f)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),Wo.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),Xo.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(Vo.calc(h),Wo.calc(h),Xo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mu(i,e,t,n,r){let s=.5*(n-e),a=.5*(r-t),o=i*i;return(2*t-2*n+s+a)*(i*o)+(-3*t+3*n-2*s-a)*o+s*i+t}function Fr(i,e,t,n){return function(r,s){let a=1-r;return a*a*s}(i,e)+function(r,s){return 2*(1-r)*r*s}(i,t)+function(r,s){return r*r*s}(i,n)}function Br(i,e,t,n,r){return function(s,a){let o=1-s;return o*o*o*a}(i,e)+function(s,a){let o=1-s;return 3*o*o*s*a}(i,t)+function(s,a){return 3*(1-s)*s*s*a}(i,n)+function(s,a){return s*s*s*a}(i,r)}var va=class extends jt{constructor(e=new le,t=new le,n=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new le){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,r.x,s.x,a.x,o.x),Br(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends jt{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,r.x,s.x,a.x,o.x),Br(e,r.y,s.y,a.y,o.y),Br(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends jt{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends jt{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends jt{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Fr(e,r.x,s.x,a.x),Fr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends jt{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Fr(e,r.x,s.x,a.x),Fr(e,r.y,s.y,a.y),Fr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Mu(o,c.x,l.x,h.x,u.x),Mu(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new le().fromArray(r))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:gi,CubicBezierCurve:va,CubicBezierCurve3:bl,EllipseCurve:Xr,LineCurve:ya,LineCurve3:Sl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:xa,SplineCurve:Ma}),wl=class extends jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ba[r.type]().fromJSON(r))}return this}},jr=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new _a(this.currentPoint.clone(),new le(e,t),new le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new va(this.currentPoint.clone(),new le(e,t),new le(n,r),new le(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new Xr(e,t,n,r,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sa=class i extends Ze{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dt(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new A,d=new le,p=new A,m=new A,y=new A,f=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-f,p.z=0*_,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:f=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-f,p.z=0*_,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(m)}for(let g=0;g<=t;g++){let v=n+g*h*r,x=Math.sin(v),E=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),d.x=g/t,d.y=M/(e.length-1),o.push(d.x,d.y);let w=c[3*M+0]*x,L=c[3*M+1],P=c[3*M+0]*E;l.push(w,L,P)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let x=v+g*e.length,E=x,M=x+e.length,w=x+e.length+1,L=x+1;s.push(E,M,L),s.push(w,L,M)}this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},El=class i extends Sa{constructor(e=1,t=1,n=4,r=8){let s=new jr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},qr=class i extends Ze{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new A,h=new le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class i extends Ze{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,y=[],f=n/2,_=0;function g(v){let x=m,E=new le,M=new A,w=0,L=v===!0?e:t,P=v===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),m++;let U=m;for(let k=0;k<=r;k++){let R=k/r*c+o,z=Math.cos(R),H=Math.sin(R);M.x=L*H,M.y=f*P,M.z=L*z,u.push(M.x,M.y,M.z),d.push(0,P,0),E.x=.5*z+.5,E.y=.5*H*P+.5,p.push(E.x,E.y),m++}for(let k=0;k<r;k++){let R=x+k,z=U+k;v===!0?h.push(z,z+1,R):h.push(z+1,z,R),w+=3}l.addGroup(_,w,v===!0?1:2),_+=w}(function(){let v=new A,x=new A,E=0,M=(t-e)/n;for(let w=0;w<=s;w++){let L=[],P=w/s,U=P*(t-e)+e;for(let k=0;k<=r;k++){let R=k/r,z=R*c+o,H=Math.sin(z),Q=Math.cos(z);x.x=U*H,x.y=-P*n+f,x.z=U*Q,u.push(x.x,x.y,x.z),v.set(H,M,Q).normalize(),d.push(v.x,v.y,v.z),p.push(R,1-P),L.push(m++)}y.push(L)}for(let w=0;w<r;w++)for(let L=0;L<s;L++){let P=y[L][w],U=y[L+1][w],k=y[L+1][w+1],R=y[L][w+1];h.push(P,U,R),h.push(U,k,R),E+=6}l.addGroup(_,E,0),_+=E})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tl=class i extends cn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vi=class i extends Ze{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];function o(d,p,m,y){let f=y+1,_=[];for(let g=0;g<=f;g++){_[g]=[];let v=d.clone().lerp(m,g/f),x=p.clone().lerp(m,g/f),E=f-g;for(let M=0;M<=E;M++)_[g][M]=M===0&&g===f?v:v.clone().lerp(x,M/E)}for(let g=0;g<f;g++)for(let v=0;v<2*(f-g)-1;v++){let x=Math.floor(v/2);v%2==0?(c(_[g][x+1]),c(_[g+1][x]),c(_[g][x])):(c(_[g][x+1]),c(_[g+1][x+1]),c(_[g+1][x]))}}function c(d){s.push(d.x,d.y,d.z)}function l(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,y){y<0&&d.x===1&&(a[p]=d.x-1),m.x===0&&m.z===0&&(a[p]=y/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new A,m=new A,y=new A;for(let f=0;f<t.length;f+=3)l(t[f+0],p),l(t[f+1],m),l(t[f+2],y),o(p,m,y,d)})(r),function(d){let p=new A;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(d),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z}(n),function(){let d=new A;for(let m=0;m<s.length;m+=3){d.x=s[m+0],d.y=s[m+1],d.z=s[m+2];let y=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(y,1-f)}var p;(function(){let m=new A,y=new A,f=new A,_=new A,g=new le,v=new le,x=new le;for(let E=0,M=0;E<s.length;E+=9,M+=6){m.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),f.set(s[E+6],s[E+7],s[E+8]),g.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),x.set(a[M+4],a[M+5]),_.copy(m).add(y).add(f).divideScalar(3);let w=u(_);h(g,M+0,m,w),h(v,M+2,y,w),h(x,M+4,f,w)}})(),function(){for(let m=0;m<a.length;m+=6){let y=a[m+0],f=a[m+2],_=a[m+4],g=Math.max(y,f,_),v=Math.min(y,f,_);g>.9&&v<.1&&(y<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),_<.2&&(a[m+4]+=1))}}()}(),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(s.slice(),3)),this.setAttribute("uv",new Se(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Al=class i extends vi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},js=new A,qs=new A,jo=new A,Ys=new ci,Rl=class extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos($s*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:f,c:_}=Ys;if(y.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),Ys.getNormal(jo),u[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let v=(g+1)%3,x=u[g],E=u[v],M=Ys[h[g]],w=Ys[h[v]],L=`${x}_${E}`,P=`${E}_${x}`;P in d&&d[P]?(jo.dot(d[P].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(w.x,w.y,w.z)),d[P]=null):L in d||(d[L]={index0:l[g],index1:l[v],normal:jo.clone()})}}for(let m in d)if(d[m]){let{index0:y,index1:f}=d[m];js.fromBufferAttribute(o,y),qs.fromBufferAttribute(o,f),p.push(js.x,js.y,js.z),p.push(qs.x,qs.y,qs.z)}this.setAttribute("position",new Se(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},yi=class extends jr{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new jr().fromJSON(r))}return this}},Em=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=bu(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,h,u,d,p;if(n&&(s=function(m,y,f,_){let g=[],v,x,E,M,w;for(v=0,x=y.length;v<x;v++)E=y[v]*_,M=v<x-1?y[v+1]*_:m.length,w=bu(m,E,M,_,!1),w===w.next&&(w.steiner=!0),g.push(Um(w));for(g.sort(Pm),v=0;v<g.length;v++)f=Lm(g[v],f);return f}(i,e,s,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let m=t;m<r;m+=t)u=i[m],d=i[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Yr(s,a,t,o,c,p,0),a};function bu(i,e,t,n,r){let s,a;if(r===function(o,c,l,h){let u=0;for(let d=c,p=l-h;d<l;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Su(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Su(s,i[s],i[s+1],a);return a&&Ia(a,a.next)&&(Jr(a),a=a.next),a}function _i(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ia(n,n.next)&&Qe(n.prev,n,n.next)!==0)n=n.next;else{if(Jr(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Yr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&function(h,u,d,p){let m=h;do m.z===0&&(m.z=Cl(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,function(y){let f,_,g,v,x,E,M,w,L=1;do{for(_=y,y=null,x=null,E=0;_;){for(E++,g=_,M=0,f=0;f<L&&(M++,g=g.nextZ,g);f++);for(w=L;M>0||w>0&&g;)M!==0&&(w===0||!g||_.z<=g.z)?(v=_,_=_.nextZ,M--):(v=g,g=g.nextZ,w--),x?x.nextZ=v:y=v,v.prevZ=x,x=v;_=g}x.nextZ=null,L*=2}while(E>1)}(m)}(i,n,r,s);let o,c,l=i;for(;i.prev!==i.next;)if(o=i.prev,c=i.next,s?Am(i,n,r,s):Tm(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Jr(i),i=c.next,l=c.next;else if((i=c)===l){a?a===1?Yr(i=Rm(_i(i),e,t),e,t,n,r,s,2):a===2&&Cm(i,e,t,n,r,s):Yr(_i(i),e,t,n,r,s,1);break}}function Tm(i){let e=i.prev,t=i,n=i.next;if(Qe(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<c?o<l?o:l:c<l?c:l,d=r>s?r>a?r:a:s>a?s:a,p=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Wi(r,o,s,c,a,l,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Am(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Qe(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,h=r.y,u=s.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,y=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,_=Cl(p,m,e,t,n),g=Cl(y,f,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=_&&x&&x.z<=g;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=f&&v!==r&&v!==a&&Wi(o,h,c,u,l,d,v.x,v.y)&&Qe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&Wi(o,h,c,u,l,d,x.x,x.y)&&Qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=_;){if(v.x>=p&&v.x<=y&&v.y>=m&&v.y<=f&&v!==r&&v!==a&&Wi(o,h,c,u,l,d,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&Wi(o,h,c,u,l,d,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rm(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Ia(r,s)&&Ku(r,n,n.next,s)&&Zr(r,s)&&Zr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Jr(n),Jr(n.next),n=i=s),n=n.next}while(n!==i);return _i(n)}function Cm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dm(a,o)){let c=$u(a,o);return a=_i(a,a.next),c=_i(c,c.next),Yr(a,e,t,n,r,s,0),void Yr(c,e,t,n,r,s,0)}o=o.next}a=a.next}while(a!==i)}function Pm(i,e){return i.x-e.x}function Lm(i,e){let t=function(r,s){let a,o=s,c=-1/0,l=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=l&&f>c&&(c=f,a=o.x<o.next.x?o:o.next,f===l))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,m,y=1/0;o=a;do l>=o.x&&o.x>=d&&l!==o.x&&Wi(h<p?l:c,h,d,p,h<p?c:l,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(l-o.x),Zr(o,r)&&(m<y||m===y&&(o.x>a.x||o.x===a.x&&Im(a,o)))&&(a=o,y=m)),o=o.next;while(o!==u);return a}(i,e);if(!t)return e;let n=$u(t,i);return _i(n,n.next),_i(t,t.next)}function Im(i,e){return Qe(i.prev,i,e.prev)<0&&Qe(e.next,i,i.next)<0}function Cl(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Um(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wi(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Dm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&Ku(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1}(i,e)&&(Zr(i,e)&&Zr(e,i)&&function(t,n){let r=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s}(i,e)&&(Qe(i.prev,i,e.prev)||Qe(i,e.prev,e))||Ia(i,e)&&Qe(i.prev,i,i.next)>0&&Qe(e.prev,e,e.next)>0)}function Qe(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ia(i,e){return i.x===e.x&&i.y===e.y}function Ku(i,e,t,n){let r=Js(Qe(i,e,t)),s=Js(Qe(i,e,n)),a=Js(Qe(t,n,i)),o=Js(Qe(t,n,e));return r!==s&&a!==o||!(r!==0||!Zs(i,t,e))||!(s!==0||!Zs(i,n,e))||!(a!==0||!Zs(t,i,n))||!(o!==0||!Zs(t,e,n))}function Zs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Js(i){return i>0?1:i<0?-1:0}function Zr(i,e){return Qe(i.prev,i,i.next)<0?Qe(i,e,i.next)>=0&&Qe(i,i.prev,e)>=0:Qe(i,e,i.prev)<0||Qe(i,i.next,e)<0}function $u(i,e){let t=new Pl(i.i,i.x,i.y),n=new Pl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Su(i,e,t,n){let r=new Pl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Wn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];wu(e),Eu(n,e);let a=e.length;t.forEach(wu);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Eu(n,t[c]);let o=Em(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function wu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qi=class i extends Ze{constructor(e=new yi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Nm,v,x,E,M,w,L=!1;_&&(v=_.getSpacedPoints(h),L=!0,d=!1,x=_.computeFrenetFrames(h,!1),E=new A,M=new A,w=new A),d||(f=0,p=0,m=0,y=0);let P=o.extractPoints(l),U=P.shape,k=P.holes;if(!Wn.isClockWise(U)){U=U.reverse();for(let N=0,O=k.length;N<O;N++){let B=k[N];Wn.isClockWise(B)&&(k[N]=B.reverse())}}let R=Wn.triangulateShape(U,k),z=U;for(let N=0,O=k.length;N<O;N++){let B=k[N];U=U.concat(B)}function H(N,O,B){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(O,B)}let Q=U.length,oe=R.length;function V(N,O,B){let $,ee,S,re=N.x-O.x,q=N.y-O.y,Y=B.x-N.x,se=B.y-N.y,de=re*re+q*q,fe=re*se-q*Y;if(Math.abs(fe)>Number.EPSILON){let me=Math.sqrt(de),we=Math.sqrt(Y*Y+se*se),ge=O.x-q/me,ve=O.y+re/me,Ce=((B.x-se/we-ge)*se-(B.y+Y/we-ve)*Y)/(re*se-q*Y);$=ge+re*Ce-N.x,ee=ve+q*Ce-N.y;let ct=$*$+ee*ee;if(ct<=2)return new le($,ee);S=Math.sqrt(ct/2)}else{let me=!1;re>Number.EPSILON?Y>Number.EPSILON&&(me=!0):re<-Number.EPSILON?Y<-Number.EPSILON&&(me=!0):Math.sign(q)===Math.sign(se)&&(me=!0),me?($=-q,ee=re,S=Math.sqrt(de)):($=re,ee=q,S=Math.sqrt(de/2))}return new le($/S,ee/S)}let j=[];for(let N=0,O=z.length,B=O-1,$=N+1;N<O;N++,B++,$++)B===O&&(B=0),$===O&&($=0),j[N]=V(z[N],z[B],z[$]);let K=[],G,Z=j.concat();for(let N=0,O=k.length;N<O;N++){let B=k[N];G=[];for(let $=0,ee=B.length,S=ee-1,re=$+1;$<ee;$++,S++,re++)S===ee&&(S=0),re===ee&&(re=0),G[$]=V(B[$],B[S],B[re]);K.push(G),Z=Z.concat(G)}for(let N=0;N<f;N++){let O=N/f,B=p*Math.cos(O*Math.PI/2),$=m*Math.sin(O*Math.PI/2)+y;for(let ee=0,S=z.length;ee<S;ee++){let re=H(z[ee],j[ee],$);b(re.x,re.y,-B)}for(let ee=0,S=k.length;ee<S;ee++){let re=k[ee];G=K[ee];for(let q=0,Y=re.length;q<Y;q++){let se=H(re[q],G[q],$);b(se.x,se.y,-B)}}}let ce=m+y;for(let N=0;N<Q;N++){let O=d?H(U[N],Z[N],ce):U[N];L?(M.copy(x.normals[0]).multiplyScalar(O.x),E.copy(x.binormals[0]).multiplyScalar(O.y),w.copy(v[0]).add(M).add(E),b(w.x,w.y,w.z)):b(O.x,O.y,0)}for(let N=1;N<=h;N++)for(let O=0;O<Q;O++){let B=d?H(U[O],Z[O],ce):U[O];L?(M.copy(x.normals[N]).multiplyScalar(B.x),E.copy(x.binormals[N]).multiplyScalar(B.y),w.copy(v[N]).add(M).add(E),b(w.x,w.y,w.z)):b(B.x,B.y,u/h*N)}for(let N=f-1;N>=0;N--){let O=N/f,B=p*Math.cos(O*Math.PI/2),$=m*Math.sin(O*Math.PI/2)+y;for(let ee=0,S=z.length;ee<S;ee++){let re=H(z[ee],j[ee],$);b(re.x,re.y,u+B)}for(let ee=0,S=k.length;ee<S;ee++){let re=k[ee];G=K[ee];for(let q=0,Y=re.length;q<Y;q++){let se=H(re[q],G[q],$);L?b(se.x,se.y+v[h-1].y,v[h-1].x+B):b(se.x,se.y,u+B)}}}function T(N,O){let B=N.length;for(;--B>=0;){let $=B,ee=B-1;ee<0&&(ee=N.length-1);for(let S=0,re=h+2*f;S<re;S++){let q=Q*S,Y=Q*(S+1);W(O+$+q,O+ee+q,O+ee+Y,O+$+Y)}}}function b(N,O,B){c.push(N),c.push(O),c.push(B)}function D(N,O,B){I(N),I(O),I(B);let $=r.length/3,ee=g.generateTopUV(n,r,$-3,$-2,$-1);X(ee[0]),X(ee[1]),X(ee[2])}function W(N,O,B,$){I(N),I(O),I($),I(O),I(B),I($);let ee=r.length/3,S=g.generateSideWallUV(n,r,ee-6,ee-3,ee-2,ee-1);X(S[0]),X(S[1]),X(S[3]),X(S[1]),X(S[2]),X(S[3])}function I(N){r.push(c[3*N+0]),r.push(c[3*N+1]),r.push(c[3*N+2])}function X(N){s.push(N.x),s.push(N.y)}(function(){let N=r.length/3;if(d){let O=0,B=Q*O;for(let $=0;$<oe;$++){let ee=R[$];D(ee[2]+B,ee[1]+B,ee[0]+B)}O=h+2*f,B=Q*O;for(let $=0;$<oe;$++){let ee=R[$];D(ee[0]+B,ee[1]+B,ee[2]+B)}}else{for(let O=0;O<oe;O++){let B=R[O];D(B[2],B[1],B[0])}for(let O=0;O<oe;O++){let B=R[O];D(B[0]+Q*h,B[1]+Q*h,B[2]+Q*h)}}n.addGroup(N,r.length/3-N,0)})(),function(){let N=r.length/3,O=0;T(z,O),O+=z.length;for(let B=0,$=k.length;B<$;B++){let ee=k[B];T(ee,O),O+=ee.length}n.addGroup(N,r.length/3-N,1)}()}this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ba[r.type]().fromJSON(r)),new i(n,e.options)}},Nm={generateTopUV:function(i,e,t,n,r){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*r],h=e[3*r+1];return[new le(s,a),new le(o,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],y=e[3*s],f=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new le(a,1-c),new le(l,1-u),new le(d,1-m),new le(y,1-_)]:[new le(o,1-c),new le(h,1-u),new le(p,1-m),new le(f,1-_)]}},Ll=class i extends vi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Il=class i extends vi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ul=class i extends Ze{constructor(e=.5,t=1,n=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new A,m=new le;for(let y=0;y<=r;y++){for(let f=0;f<=n;f++){let _=s+f/n*a;p.x=u*Math.cos(_),p.y=u*Math.sin(_),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<r;y++){let f=y*(n+1);for(let _=0;_<n;_++){let g=_+f,v=g,x=g+n+1,E=g+n+2,M=g+1;o.push(v,x,M),o.push(x,E,M)}}this.setIndex(o),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Dl=class i extends Ze{constructor(e=new yi([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Wn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,_=m.length;f<_;f++){let g=m[f];Wn.isClockWise(g)===!0&&(m[f]=g.reverse())}let y=Wn.triangulateShape(p,m);for(let f=0,_=m.length;f<_;f++){let g=m[f];p=p.concat(g)}for(let f=0,_=p.length;f<_;f++){let g=p[f];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,_=y.length;f<_;f++){let g=y[f],v=g[0]+u,x=g[1]+u,E=g[2]+u;n.push(v,x,E),c+=3}}this.setIndex(n),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(s,3)),this.setAttribute("uv",new Se(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}},Kr=class i extends Ze{constructor(e=1,t=32,n=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new A,d=new A,p=[],m=[],y=[],f=[];for(let _=0;_<=n;_++){let g=[],v=_/n,x=0;_===0&&a===0?x=.5/t:_===n&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let M=E/t;u.x=-e*Math.cos(r+M*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(r+M*s)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(M+x,1-v),g.push(l++)}h.push(g)}for(let _=0;_<n;_++)for(let g=0;g<t;g++){let v=h[_][g+1],x=h[_][g],E=h[_+1][g],M=h[_+1][g+1];(_!==0||a>0)&&p.push(v,x,M),(_!==n-1||c<Math.PI)&&p.push(x,E,M)}this.setIndex(p),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(y,3)),this.setAttribute("uv",new Se(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Nl=class i extends vi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$r=class i extends Ze{constructor(e=1,t=.4,n=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let m=0;m<=r;m++){let y=m/r*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(y),u.y=(e+t*Math.cos(f))*Math.sin(y),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/r),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=r;m++){let y=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,_=(r+1)*(p-1)+m,g=(r+1)*p+m;a.push(y,f,g),a.push(f,_,g)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ol=class i extends Ze{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],c=[],l=[],h=[],u=new A,d=new A,p=new A,m=new A,y=new A,f=new A,_=new A;for(let v=0;v<=n;++v){let x=v/n*s*Math.PI*2;g(x,s,a,e,p),g(x+.01,s,a,e,m),f.subVectors(m,p),_.addVectors(m,p),y.crossVectors(f,_),_.crossVectors(y,f),y.normalize(),_.normalize();for(let E=0;E<=r;++E){let M=E/r*Math.PI*2,w=-t*Math.cos(M),L=t*Math.sin(M);u.x=p.x+(w*_.x+L*y.x),u.y=p.y+(w*_.y+L*y.y),u.z=p.z+(w*_.z+L*y.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(v/n),h.push(E/r)}}for(let v=1;v<=n;v++)for(let x=1;x<=r;x++){let E=(r+1)*(v-1)+(x-1),M=(r+1)*v+(x-1),w=(r+1)*v+x,L=(r+1)*(v-1)+x;o.push(E,M,L),o.push(M,w,L)}function g(v,x,E,M,w){let L=Math.cos(v),P=Math.sin(v),U=E/x*v,k=Math.cos(U);w.x=M*(2+k)*.5*L,w.y=M*(2+k)*P*.5,w.z=M*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xi=class i extends Ze{constructor(e=new xa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,l=new le,h=new A,u=[],d=[],p=[],m=[];function y(f){h=e.getPointAt(f/t,h);let _=a.normals[f],g=a.binormals[f];for(let v=0;v<=r;v++){let x=v/r*Math.PI*2,E=Math.sin(x),M=-Math.cos(x);c.x=M*_.x+E*g.x,c.y=M*_.y+E*g.y,c.z=M*_.z+E*g.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)y(f);y(s===!1?t:0),function(){for(let f=0;f<=t;f++)for(let _=0;_<=r;_++)l.x=f/t,l.y=_/r,p.push(l.x,l.y)}(),function(){for(let f=1;f<=t;f++)for(let _=1;_<=r;_++){let g=(r+1)*(f-1)+(_-1),v=(r+1)*f+(_-1),x=(r+1)*f+_,E=(r+1)*(f-1)+_;m.push(g,v,E),m.push(v,x,E)}}()})(),this.setIndex(m),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fl=class extends Ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),_=o.getX(p+(y+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,_),Tu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Tu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Tu(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var W0=Object.freeze({__proto__:null,BoxGeometry:It,CapsuleGeometry:El,CircleGeometry:qr,ConeGeometry:Tl,CylinderGeometry:cn,DodecahedronGeometry:Al,EdgesGeometry:Rl,ExtrudeGeometry:Qi,IcosahedronGeometry:Ll,LatheGeometry:Sa,OctahedronGeometry:Il,PlaneGeometry:pt,PolyhedronGeometry:vi,RingGeometry:Ul,ShapeGeometry:Dl,SphereGeometry:Kr,TetrahedronGeometry:Nl,TorusGeometry:$r,TorusKnotGeometry:Ol,TubeGeometry:xi,WireframeGeometry:Fl});var Xe=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends Xe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ks(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:s=e,o=2*t-n;break;case Dh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:a=e,c=2*n-t;break;case Dh:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),y=m*m,f=y*m,_=-d*f+2*d*y-d*m,g=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*m+1,v=(-1-p)*f+(1.5+p)*y+.5*m,x=p*f-p*y;for(let E=0;E!==o;++E)s[E]=_*a[h+E]+g*a[l+E]+v*a[c+E]+x*a[u+E];return s}},zl=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},kl=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return _o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Om(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_o,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ln.prototype.TimeBufferType=Float32Array,ln.prototype.ValueBufferType=Float32Array,ln.prototype.DefaultInterpolation=ta;var oi=class extends ln{};oi.prototype.ValueTypeName="bool",oi.prototype.ValueBufferType=Array,oi.prototype.DefaultInterpolation=ea,oi.prototype.InterpolantFactoryMethodLinear=void 0,oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends ln{};Hl.prototype.ValueTypeName="color";var Gl=class extends ln{};Gl.prototype.ValueTypeName="number";var Vl=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let h=l+o;l!==h;l+=4)Bt.slerpFlat(s,0,a,l-o,a,l,c);return s}},zr=class extends ln{InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};zr.prototype.ValueTypeName="quaternion",zr.prototype.DefaultInterpolation=ta,zr.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends ln{};li.prototype.ValueTypeName="string",li.prototype.ValueBufferType=Array,li.prototype.DefaultInterpolation=ea,li.prototype.InterpolantFactoryMethodLinear=void 0,li.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends ln{};Wl.prototype.ValueTypeName="vector";var Au={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xl=class{constructor(e,t,n){let r=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){c++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Fm=new Xl,Qr=class{constructor(e){this.manager=e!==void 0?e:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var jl=class extends Qr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Au.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Hr("img");function c(){h(),Au.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ea=class extends Qr{constructor(e){super(e)}load(e,t,n,r){let s=new Et,a=new jl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},es=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ta=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qo=new Ae,Ru=new A,Cu=new A,ql=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var X0=new Ae,j0=new A,q0=new A;var Yl=class extends ql{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Aa=class extends es{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Y0=new Ae,Z0=new Ae,J0=new Ae;var K0=new A,$0=new Bt,Q0=new A,ev=new A;var tv=new A,nv=new Bt,iv=new A,rv=new A;var nc="\\[\\]\\.:\\/",Bm=new RegExp("["+nc+"]","g"),Yo="[^"+nc+"]",zm="[^"+nc.replace("\\.","")+"]",km=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Yo)+/(WCOD+)?/.source.replace("WCOD",zm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo)+"$"),Hm=["material","materials","bones","map"],Ye=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(e){let t=km.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Hm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=class{constructor(i,e,t){let n=t||Ye.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray],Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);var Ra=class{constructor(e,t,n=0,r=1/0){this.ray=new fi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Zl(e,this,n,t),n.sort(Pu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Zl(e[r],this,n,t);return n.sort(Pu),n}};function Pu(i,e){return i.distance-e.distance}function Zl(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,a=r.length;s<a;s++)Zl(r[s],e,t,!0)}}var av=new le;var ov=new A,lv=new A;var cv=new A;var hv=new A,uv=new Ae,dv=new Ae;var pv=new A,fv=new Ee,mv=new Ee;var gv=new A,vv=new A,yv=new A;var _v=new A,xv=new Vr;var Mv=new fn;var bv=new A;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zo}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zo);var In=(i,e,t)=>Math.min(t,Math.max(e,i)),xt=(i,e,t)=>{let n=In((t-i)/(e-i),0,1);return n*n*(3-2*n)},Ut=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Ua=i=>{let e=In(i,0,1);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},Mi=Math.PI*2,ft={half:2.675,sealStart:1.605,width:1.605,waist:1.3375,thick:.66875,neck:.173875,flare:.093625,pitch:.19795,depth:.1177},ic=ft.half*2,id=ft.width*4,Qu=id/Mi,Da=.68*2.675,Na=.7*2.675,ed=ic,ns=id;function Ln(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function td(i,e,t,n,r,s){let a=Math.min(s,n/2,r/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Vm(){let i=Ln(256,256),e=i.getContext("2d"),t=e.createRadialGradient(128,128,4,128,128,126);return t.addColorStop(0,"rgba(50,32,16,.42)"),t.addColorStop(.35,"rgba(50,32,16,.22)"),t.addColorStop(.7,"rgba(50,32,16,.07)"),t.addColorStop(1,"rgba(50,32,16,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),new zt(i)}function Wm(i,e){return new wa({color:new Ee(i),roughness:.32,metalness:.02,sheen:.65,sheenColor:new Ee(e||"#ffffff"),sheenRoughness:.5,clearcoat:.25,clearcoatRoughness:.5})}function nd(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}var Oa=class{constructor(e,t={}){this.container=e,this.onReady=t.onReady||(()=>{}),this.onCandyPick=t.onCandyPick||(()=>{}),this.onLidPick=t.onLidPick||(()=>{}),this.onPointer=t.onPointer||(()=>{}),this.onFail=t.onFail||(()=>{}),this.state=null,this.mode="craft",this.step="write",this.progress=0,this.design=null,this.doneCandies=[],this.activeIndex=0,this.ready=!1,this.t=0,this.last=performance.now(),this.pointerDown=!1,this.drag=null,this.sounds=t.sound||null,this.lidOpen=!0,this.sheetFlip=0,this.animProgress=0,this.animTime=0,this._animStep=null,this._slipP=-1,this._sheetP=-1,this.paperKey=tn[0].key,this.stickerKey="heart",this.textures={},this.paperTextures={},this.backTextures={},this.candyParams={pinchL:0,pinchR:0,crimpL:0,crimpR:0,cutL:0,cutR:0,sticker:0,roll:0},this.targetParams={pinchL:0,pinchR:0,crimpL:0,crimpR:0,cutL:0,cutR:0,sticker:0,roll:0},this.geometryDirty=!0,this.lastGeo="",this.layout={},this.tools={},this.lidTarget={open:!0},this.readMode=!1,this.miniLayout=[],this.init()}async init(){try{this.renderer=new Wr({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{this.onFail();return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Ve,this.renderer.toneMapping=Kl,this.renderer.toneMappingExposure=.98,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Jl,this.renderer.domElement.className="wc-canvas",this.container.appendChild(this.renderer.domElement),this.scene=new ga,this.scene.background=new Ee("#f6eddd"),this.camera=new wt(33,1,.1,100),this.camera.position.set(0,13.6,7.2),this.camera.lookAt(0,0,.2),this.scene.add(new Ta(16775663,13876898,.92)),this.scene.add(new Aa(16775406,.32));let e=new ts(16774114,1.85);e.position.set(-4.5,9.5,6.5),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-7,e.shadow.camera.right=7,e.shadow.camera.top=7,e.shadow.camera.bottom=-7,e.shadow.camera.near=.5,e.shadow.camera.far=28,e.shadow.bias=-4e-4,e.shadow.normalBias=.02,e.shadow.radius=4,this.scene.add(e),this.sun=e;let t=new ts(16775408,.7);t.position.set(5,6,-4),this.scene.add(t),this.shadowTex=Vm();try{this.buildTable(),this.buildSlip(),this.buildSheet(),this.buildCandy(),this.buildBox(),this.buildTools()}catch(n){console.error(n),this.onFail(n);return}this.ready=!0,this.resize(),this.onReady(),this.renderer.setAnimationLoop(()=>this.tick()),this.loadAssets().catch(n=>console.warn(n)),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.container),this.resize(),this.container.addEventListener("pointerdown",n=>this.pointerDownEvent(n)),this.container.addEventListener("pointermove",n=>this.pointerMoveEvent(n)),this.container.addEventListener("pointerup",n=>this.pointerUpEvent(n)),this.container.addEventListener("pointercancel",n=>this.pointerUpEvent(n)),this.container.addEventListener("pointerleave",n=>{this.pointerDown||(this.container.dataset.over="")}),this.renderer.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.onFail(new Error("WebGL context lost"))})}async loadAssets(){let e=new Ea,t=this.renderer.capabilities.getMaxAnisotropy(),n=(c,l=!0)=>new Promise(h=>{let u=!1,d=m=>{u||(u=!0,clearTimeout(p),m&&(m.anisotropy=t,l&&(m.colorSpace=Ve)),h(m||null))},p=setTimeout(()=>d(null),12e3);e.load(c,m=>d(m),void 0,()=>d(null))}),[r,s]=await Promise.all([n("assets/table.webp"),n("assets/paper-grain.webp",!1)]);r&&(r.wrapS=r.wrapT=on,r.repeat.set(1,1),r.center.set(.5,.5),r.rotation=Math.PI/2,this.textures.table=r,this.tableMesh.material.map=r,this.tableMesh.material.needsUpdate=!0),s&&(this.textures.grain=s);let a=await Promise.all(tn.map(async c=>[c.key,await n(`assets/papers/${c.key}.webp`)]));for(let[c,l]of a)l&&(this.paperTextures[c]=l);for(let c of tn)this.backTextures[c.key]=this.makeBackTexture(c);let o=this.paperTextures[this.paperKey];o&&(this.sheetFrontMat.map=o,this.sheetFrontMat.color.set(16777215),this.sheetFrontMat.needsUpdate=!0,this.candyMat.map=o,this.candyMat.color.set(16777215),this.candyMat.needsUpdate=!0),this.updateLidTextures(),this.drawSlip(this.currentWish||""),this.state&&this.setState(this.state)}makeBackTexture(e){let t=Ln(512,512),n=t.getContext("2d");if(n.fillStyle=e.back||"#fbf6ee",n.fillRect(0,0,512,512),e.print){n.save(),n.globalAlpha=.12,n.fillStyle=e.card;for(let a=0;a<512;a+=64)n.fillRect(a,0,18,512);n.restore()}let r=n.createLinearGradient(0,0,512,512);r.addColorStop(0,"rgba(255,255,255,.28)"),r.addColorStop(.5,"rgba(120,90,60,.03)"),r.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=r,n.fillRect(0,0,512,512);let s=new zt(t);return s.colorSpace=Ve,s.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),s}buildTable(){let e=new pt(44,44),t=new Xe({color:15984338,roughness:.97,metalness:0}),n=new xe(e,t);n.rotation.x=-Math.PI/2,n.position.y=-.02,n.receiveShadow=!0,this.scene.add(n),this.tableMesh=n;let r=new xe(new pt(44,44),new gn({color:16774372,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=-.01,this.scene.add(r)}addContactShadow(e,t,n,r=.55){let s=new gn({map:this.shadowTex,transparent:!0,opacity:r,depthWrite:!1,color:2956304}),a=new xe(new pt(t,n),s);return a.rotation.x=-Math.PI/2,a.position.y=.002-e.position.y,a.renderOrder=1,e.add(a),a}buildSlip(){this.slip=new et,this.slip.position.set(0,.02,-.22),this.scene.add(this.slip),this.slipCanvas=Ln(1200,740),this.slipTex=new zt(this.slipCanvas),this.slipTex.colorSpace=Ve,this.slipTex.anisotropy=this.renderer.capabilities.getMaxAnisotropy();let e=new Xe({map:this.slipTex,roughness:.97,metalness:0,side:tr}),t=new pt(4.7,2.9,48,30),n=new xe(t,e);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,n.castShadow=!0,this.slip.add(n),this.slipMesh=n;let r=t.attributes.position;for(let s=0;s<r.count;s++){let a=r.getX(s),o=r.getY(s),c=Math.max(Math.abs(a)/2.35,Math.abs(o)/1.45);r.setZ(s,Math.pow(c,6)*.035)}t.computeVertexNormals(),t.userData.base=Float32Array.from(t.attributes.position.array),this.addContactShadow(this.slip,5.7,3.7,.5),this.slipShadow=this.slip.children[this.slip.children.length-1],this.drawSlip("")}drawSlip(e){var v;let t=this.slipCanvas;if(!t)return;let n=t.getContext("2d"),r=t.width,s=t.height;n.clearRect(0,0,r,s);let a=n.createLinearGradient(0,0,r,s);a.addColorStop(0,"#fffdf8"),a.addColorStop(.55,"#fdfaf2"),a.addColorStop(1,"#f8f2e7"),n.fillStyle=a,n.fillRect(0,0,r,s),(v=this.textures.grain)!=null&&v.image&&(n.save(),n.globalAlpha=.12,n.globalCompositeOperation="multiply",n.drawImage(this.textures.grain.image,0,0,r,s),n.restore()),n.save(),n.strokeStyle="rgba(120,100,70,.06)",n.lineWidth=2,n.strokeRect(1,1,r-2,s-2),n.restore();let o=(e||"").trim(),l=o||"\u4F60\u7684\u613F\u671B\u5199\u5728\u8FD9\u91CC",h=l.split(`
`),u=120;l.length>12&&(u=100),l.length>24&&(u=82),l.length>44&&(u=64),l.length>80&&(u=52);let d=`400 ${u}px "Ma Shan Zheng", "KaiTi", "STKaiti", cursive`;n.font=d,n.textAlign="center",n.textBaseline="middle";let p=r*.84,m=[];for(let x of h){if(!x){m.push("");continue}let E="";for(let M of Array.from(x)){let w=E+M;n.measureText(w).width>p&&E?(m.push(E),E=M):E=w}E&&m.push(E)}let y=m.slice(0,5),f=u*1.32,_=f*y.length,g=s/2-_/2+f/2;n.fillStyle=o?"rgba(63,58,53,.92)":"rgba(86,76,64,.32)";for(let x of y)n.fillText(x,r/2,g),g+=f;this.slipTex.needsUpdate=!0}updateSlipRoll(e){var c;let t=(c=this.slipMesh)==null?void 0:c.geometry,n=t==null?void 0:t.userData.base;if(!n)return;let r=t.attributes.position,s=2.9,a=.24,o=e*s;for(let l=0,h=0;l<r.count;l++,h+=3){let u=n[h],d=n[h+1],p=n[h+2],m=s/2-d,y=d,f=p;if(e>.001&&m<o){let _=(o-m)/a,g=a+Math.floor(_/(Math.PI*2))*.016;y=s/2-o+g*Math.sin(_),f=g*(1-Math.cos(_))}r.setXYZ(l,u,y,f)}r.needsUpdate=!0,t.computeVertexNormals(),this.slipShadow&&(this.slipShadow.material.opacity=.5*(1-xt(.1,.9,e)*.8),this.slipShadow.scale.x=1-e*.35,this.slipShadow.position.z=e*.75),this._slipP=e}updateSheetRoll(e){var l;let t=(l=this.sheetMesh)==null?void 0:l.geometry,n=t==null?void 0:t.userData.base;if(!n)return;let r=t.attributes.position,s=ns,a=Qu,o=e*s;for(let h=0,u=0;h<r.count;h++,u+=3){let d=n[u],p=n[u+1],m=n[u+2],y=s/2-p,f=p,_=m;if(e>.001&&y<o){let g=(o-y)/a;f=(s-o)*.5+a*Math.sin(g),_=a*(1-Math.cos(g))+m}else e>.001&&(f=p+o*.5);r.setXYZ(h,d,f,_)}r.needsUpdate=!0,t.computeVertexNormals();let c=this.sheetShadow;c&&(c.material.opacity=.5*(1-xt(.15,.85,e)*.7),c.position.z=e*.55),this._sheetP=e}buildSheet(){this.sheet=new et,this.sheet.position.set(0,.025,.1),this.scene.add(this.sheet),this.sheetFrontMat=new Xe({color:xn(this.paperKey).base,roughness:.94,metalness:0,side:tr}),this.sheetMesh=new xe(new pt(ed,ns,72,96),this.sheetFrontMat),this.sheetMesh.rotation.x=-Math.PI/2,this.sheetMesh.receiveShadow=!0,this.sheetMesh.castShadow=!0,this.sheet.add(this.sheetMesh);let e=this.sheetMesh.geometry,t=e.attributes.position;for(let n=0;n<t.count;n++){let r=t.getX(n)/(ed/2),s=t.getY(n)/(ns/2);t.setZ(n,Math.pow(Math.abs(r),5)*.05+Math.pow(Math.abs(s),5)*.04)}e.computeVertexNormals(),e.userData.base=Float32Array.from(e.attributes.position.array),this.addContactShadow(this.sheet,6.5,7.7,.5),this.sheetShadow=this.sheet.children[this.sheet.children.length-1],this.glueMark=new xe(new pt(4.9,.4),new gn({color:9425646,transparent:!0,opacity:.82,depthWrite:!1})),this.glueMark.rotation.x=-Math.PI/2,this.glueMark.position.set(-2.45,.08,ns/2-.42),this.glueMark.renderOrder=2,this.glueMark.scale.x=.001,this.glueMark.visible=!1,this.sheet.add(this.glueMark),this.sheet.scale.set(.001,.001,.001),this.sheet.visible=!1}buildCandy(){this.candy=new et,this.candy.position.set(0,.66,.2),this.scene.add(this.candy);let e=Da.toFixed(4),t=Na.toFixed(4),n=ft.pitch.toFixed(4),r=ft.half.toFixed(4),s=ft.depth.toFixed(4),a=(ft.sealStart+.013375).toFixed(4),o=(ft.sealStart+.1605).toFixed(4),c={uCut:{value:new le(0,0)},uCrimp:{value:new le(0,0)}};this.candyUniforms=c,this.candyMat=new Xe({color:xn(this.paperKey).base,roughness:.9,metalness:0,side:tr,alphaToCoverage:!0}),this.candyMat.onBeforeCompile=d=>{d.uniforms.uCut=c.uCut,d.uniforms.uCrimp=c.uCrimp,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rest;
varying vec3 vRest;
varying vec3 vAcross;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = rest;
vAcross = normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest;
varying vec3 vAcross;
uniform vec2 uCut;
uniform vec2 uCrimp;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  float wcSealed = smoothstep(${a}, ${o}, abs(vRest.x));
  float wcCrimp = vRest.x > 0.0 ? uCrimp.y : uCrimp.x;
  wcCrimp = wcSealed * step(vRest.z, mix(${(-Na).toFixed(4)}, ${t}, wcCrimp)) * step(0.001, wcCrimp);
  normal = normalize(normal + vAcross * (-cos(vRest.z * 6.2831853 / ${n}) * 1.25 * wcCrimp));`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
  float wcTooth = abs(fract(vRest.z / ${n}) - 0.5) * 2.0;
  float wcPinked = abs(vRest.x) - (${r} - ${s} * wcTooth);
  float wcSoft = max(fwidth(wcPinked), 1e-4);
  float wcCut = vRest.x > 0.0 ? uCut.y : uCut.x;
  float wcShorn = step(mix(${e}, ${(-Da).toFixed(4)}, wcCut), vRest.z) * step(0.001, wcCut);
  float wcKept = 1.0 - smoothstep(-wcSoft, wcSoft, wcPinked);
  float wcThere = mix(1.0, wcKept, wcShorn);
  if (wcThere < 0.5) discard;`)},this.candyMat.customProgramCacheKey=()=>"wc-candy-craft",this.candyMesh=new xe(new Ze,this.candyMat),this.candyMesh.castShadow=!0,this.candyMesh.receiveShadow=!0,this.candy.add(this.candyMesh),this.stickerCanvas=Ln(256,256),this.stickerTex=new zt(this.stickerCanvas),this.stickerTex.colorSpace=Ve;let l=new gn({map:this.stickerTex,transparent:!0,depthWrite:!1,side:tr}),h=new pt(.72,.72,12,12);h.rotateX(-Math.PI/2);let u=h.attributes.position;for(let d=0;d<u.count;d++){let p=u.getX(d),m=u.getZ(d)+.12;u.setZ(d,m),u.setY(d,this.candyTopY(p,m)+.008)}h.computeVertexNormals(),this.stickerPlane=new xe(h,l),this.stickerPlane.renderOrder=3,this.candy.add(this.stickerPlane),this.stickerPlane.visible=!1,this.candyShadow=this.addContactShadow(this.candy,6.7,4,.42),this.candy.scale.set(.001,.001,.001),this.candy.visible=!1,this.rebuildCandy(),this.setCandySticker("heart")}candyTopY(e,t){let n=ft.half,r=Math.abs(e)/n,s=Math.min(1,r/.61),a=Math.max(.0035,.25*Math.sqrt(Math.max(0,1-Math.pow(s,3.4)))),o=a/.25,c=.6-.1*Math.pow(o,1.3),l=(r-.57)/.13;c-=.065*Math.exp(-l*l),c+=.035*xt(.6,1,r);let h=In(t/(c*n),-.999,.999),u=Math.sqrt(1-h*h),d=Math.pow(u,1.3),m=.024*(xt(.2,.47,r)*(1-xt(.555,.615,r)))*Math.sin(7.3*h+5*r)*(.55+.45*Math.cos(2.7*h)),y=(a+m*(a/.25+.12))*d;return y+=xt(.58,.63,r)*(.009*Math.sin(6.1*h+7*r)+.06*(h*h-.33)*Math.max(0,r-.6)),y*n}candyGeometry({pinchL:e=1,pinchR:t=1,size:n=ic,pinked:r=!1,withRest:s=!1}={}){let a=n/ic,o=ft.half*a,c=Qu*a,l=126,h=96,u=h+1,d=new Float32Array(l+1),p=new Float32Array(l+1),m=new Float32Array(l+1),y=new Float32Array(l+1);for(let E=0;E<=l;E++){let M=-1+2*E/l,w=Math.abs(M),L=Math.min(1,w/(.6+.01)),P=Math.max(.0035,.25*Math.sqrt(Math.max(0,1-Math.pow(L,3.4)))),U=P/.25,k=.6-(.6-.5)*Math.pow(U,1.3),R=(w-(.6-.03))/.13;k-=.065*Math.exp(-R*R),k+=.035*xt(.6,1,w),d[E]=M*o,p[E]=P,m[E]=k,y[E]=w}let f=new Float32Array((l+1)*u*3),_=s?new Float32Array((l+1)*u*3):null,g=new Float32Array((l+1)*u*2),v=[];for(let E=0;E<=l;E++){let M=d[E],w=y[E],L=p[E],P=m[E],U=M<0,k=U?1:0,R=xt(.12,.62,w),H=(U?e:t)*R+Math.min(e,t)*(1-R);for(let Q=0;Q<=h;Q++){let oe=Q/h*Mi+Math.PI*1.5,V=Math.cos(oe),j=Math.sin(oe),K=Math.sign(j)*Math.pow(Math.abs(j),1.3),Z=.024*(xt(.2,.47,w)*(1-xt(.555,.615,w)))*Math.sin(7.3*V+1.9*k+5*w)*(.55+.45*Math.cos(2.7*V+1.3*1.9*k)),ce=(L+Z*(L/.25+.12))*K;ce+=xt(.6-.02,.6+.03,w)*(.009*Math.sin(6.1*V+7*w+1.7*k)+.06*(V*V-.33)*Math.max(0,w-.6));let T=M,b=ce*o,D=P*V*o;if(r){let $=P*V/.074,S=(1-.044*(Math.abs($-Math.floor($)-.5)*2))*o;Math.abs(T)>S&&(T=Math.sign(T)*S)}let W=c*j,I=c*V,X=W+(b-W)*H,N=I+(D-I)*H,O=(E*u+Q)*3;f[O]=T,f[O+1]=X,f[O+2]=N,_&&(_[O]=T,_[O+1]=b,_[O+2]=D);let B=(E*u+Q)*2;g[B]=(M/o+1)*.5,g[B+1]=Q/h}}for(let E=0;E<l;E++)for(let M=0;M<h;M++){let w=E*u+M,L=w+u;v.push(w,L,w+1,L,L+1,w+1)}let x=new Ze;return x.setAttribute("position",new _t(f,3)),x.setAttribute("uv",new _t(g,2)),_&&x.setAttribute("rest",new _t(_,3)),x.setIndex(v),x.computeVertexNormals(),x}rebuildCandy(){let e=this.candyParams,t=[e.pinchL,e.pinchR].map(r=>r.toFixed(3)).join("|");if(t===this.lastGeo)return;this.lastGeo=t;let n=this.candyMesh.geometry;this.candyMesh.geometry=this.candyGeometry({pinchL:e.pinchL,pinchR:e.pinchR,withRest:!0}),n&&n.dispose&&n.dispose()}setCandySticker(e){this.stickerKey=e;let t=this.stickerCanvas.getContext("2d");if(t.clearRect(0,0,256,256),e!=="none"){let n=Ms(e,256);t.drawImage(n,0,0)}this.stickerTex.needsUpdate=!0,this.stickerPlane.visible=e!=="none"&&this.candyParams.sticker>.005,this.stickerPlane.scale.setScalar(1+.18*(1-this.candyParams.sticker))}buildBox(){this.box=new et,this.box.position.set(3,0,-2.85),this.scene.add(this.box),this.S=1.9,this.H=.52,this.TH=.06,this.pinkMat=new Xe({color:16479907,roughness:.88,metalness:0}),this.whiteMat=new Xe({color:16644851,roughness:.96,metalness:0}),this.innerMat=new Xe({color:16776437,roughness:.98,metalness:0});let e=this.S,t=this.H,n=this.TH,r=new xe(new It(e,n,e),this.pinkMat);r.position.y=n/2,r.castShadow=!0,r.receiveShadow=!0,this.box.add(r);let s=(l,h,u,d,p,m)=>{let y=new xe(new It(l,h,u),this.pinkMat);return y.position.set(d,p,m),y.castShadow=!0,y.receiveShadow=!0,this.box.add(y),y};s(e,t,n,0,t/2,-e/2+n/2),s(e,t,n,0,t/2,e/2-n/2),s(n,t,e,-e/2+n/2,t/2,0),s(n,t,e,e/2-n/2,t/2,0);let a=(l,h,u,d,p,m)=>{let y=new xe(new pt(l,h),this.innerMat);return y.position.set(u,d,p),y.rotation.y=m,y.receiveShadow=!0,this.box.add(y),y};a(e-n*2,t-.06,0,t/2,-e/2+n+.002,0),a(e-n*2,t-.06,0,t/2,e/2-n-.002,Math.PI),a(e-n*2,t-.06,-e/2+n+.002,t/2,0,Math.PI/2),a(e-n*2,t-.06,e/2-n-.002,t/2,0,-Math.PI/2);let o=new xe(new pt(e-n*2,e-n*2),this.innerMat);o.rotation.x=-Math.PI/2,o.position.y=n+.004,o.receiveShadow=!0,this.box.add(o),this.shredGroup=new et,this.shredGroup.position.y=this.H*.55,this.box.add(this.shredGroup),this.shredTex=new zt(Ln(16,16)),this.shredTex.colorSpace=Ve;let c=new Xe({map:this.shredTex,transparent:!0,alphaTest:.05,roughness:.9,metalness:0,depthWrite:!1});this.shredPlane=new xe(new pt(e-.22,e-.22),c),this.shredPlane.rotation.x=-Math.PI/2,this.shredPlane.position.y=.01,this.shredGroup.add(this.shredPlane),this.shred3D=new et,this.shredGroup.add(this.shred3D),this.buildShreds("rainbow"),this.lid=new et,this.box.add(this.lid),this.lidBoard=new xe(new It(e+.14,.09,e+.14),[this.pinkMat,this.pinkMat,this.pinkMat,this.pinkMat,this.pinkMat,this.pinkMat]),this.lidBoard.castShadow=!0,this.lidBoard.receiveShadow=!0,this.lid.add(this.lidBoard),this.lidTopMat=new Xe({color:16777215,roughness:.88,metalness:0}),this.lidBottomMat=new Xe({color:16776437,roughness:.96,metalness:0}),this.lidBoard.material[2]=this.lidTopMat,this.lidBoard.material[3]=this.lidBottomMat,this.lidInnerTex=new zt(Ln(512,512)),this.lidInnerTex.colorSpace=Ve,this.lidBottomMat.map=this.lidInnerTex,this.lidBottomMat.needsUpdate=!0,this.ribbonGroup=new et,this.lid.add(this.ribbonGroup),this.buildRibbon(),this.addContactShadow(this.box,3.2,3.1,.55),this.miniCandies=[],this.miniStickerTex={};for(let l=0;l<12;l++){let h=new et,u=new Xe({color:16777215,roughness:.92,metalness:0,side:tr}),d=new xe(this.candyGeometry({pinchL:1,pinchR:1,size:.92,pinked:!0}),u);d.castShadow=!1,h.add(d);let p=new xe(new pt(.22,.22),new gn({map:this.stickerTex,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(0,.124,.04),h.add(p),h.userData={candyIndex:l,mesh:d,sticker:p,material:u},h.userData.stickerKey="",h.visible=!1,h.position.y=.68,this.box.add(h),this.miniCandies.push(h)}this.updateLidTextures()}buildRibbon(){var m,y;for(;this.ribbonGroup.children.length;)(y=(m=this.ribbonGroup.children.pop().geometry)==null?void 0:m.dispose)==null||y.call(m);let e=this.design?Ai(this.design.ribbon):Ai("cream"),t=Wm(e.color,e.dark);this.ribbonMat=t;let n=this.S;if(e.kind==="none"){this.ribbonGroup.visible=!1;return}this.ribbonGroup.visible=!0;let r=-n*.26,s=-n*.26,a=new xe(new It(n+.42,.018,.075),t);a.position.set(0,.06,s),a.castShadow=!0,this.ribbonGroup.add(a);let o=new xe(new It(.075,.018,n+.42),t);o.position.set(r,.061,0),o.castShadow=!0,this.ribbonGroup.add(o);let c=new et;c.position.set(r,0,s),this.ribbonGroup.add(c);let l=f=>{let _=[new A(0,.06,0),new A(f*.3,.17,.08),new A(f*.49,.24,.02),new A(f*.37,.09,-.06),new A(0,.06,0)],g=new gi(_),v=new xe(new xi(g,28,.022,8,!1),t);v.castShadow=!0,c.add(v)};l(1),l(-1);let h=new xe(new Kr(.058,20,16),t);h.position.set(0,.075,0),h.scale.set(1,.68,.82),h.castShadow=!0,c.add(h);for(let f of[-1,1]){let _=new xe(new It(.07,.012,.56),t);_.position.set(f*.16,.045,.32),_.rotation.y=f*.32,_.rotation.z=f*.04,c.add(_)}this.tagCanvas=Ln(512,340),this.tagTex=new zt(this.tagCanvas),this.tagTex.colorSpace=Ve,this.tagMat=new Xe({map:this.tagTex,roughness:.94,metalness:0,transparent:!0});let u=new xe(new pt(.86,.57),this.tagMat);u.position.set(.86,.055,.42),u.rotation.x=-Math.PI/2,u.rotation.z=-.18,this.ribbonGroup.add(u),this.tagMesh=u,this.drawTag();let d=[new A(r+.03,.05,s+.05),new A(-.08,.04,.02),new A(.34,.04,.3),new A(.5,.04,.42)],p=new xe(new xi(new gi(d),20,.006,5,!1),new Xe({color:14273458,roughness:.9}));this.ribbonGroup.add(p)}drawTag(){var o,c,l,h;if(!this.tagCanvas)return;let e=this.tagCanvas,t=e.getContext("2d"),n=e.width,r=e.height;t.clearRect(0,0,n,r),t.save(),td(t,12,12,n-24,r-24,34),t.fillStyle="#fbf1dc",t.shadowColor="rgba(60,40,20,.25)",t.shadowBlur=18,t.shadowOffsetY=8,t.fill(),t.restore(),t.save(),td(t,12,12,n-24,r-24,34),t.strokeStyle="rgba(120,90,55,.25)",t.lineWidth=2,t.stroke(),t.restore(),t.beginPath(),t.arc(58,54,13,0,Mi),t.fillStyle="#f5e4c5",t.fill(),t.strokeStyle="rgba(120,90,55,.3)",t.lineWidth=2,t.stroke();let s=(c=(o=this.design)==null?void 0:o.to)==null?void 0:c.trim(),a=(h=(l=this.design)==null?void 0:l.from)==null?void 0:h.trim();t.textAlign="center",t.textBaseline="middle",t.fillStyle="#5b4c3b",t.font='400 92px "Ma Shan Zheng", "KaiTi", cursive',t.fillText(s?`\u7ED9${s}`:"\u7ED9\u4F60",n/2+16,r/2-12),a&&(t.font='400 42px "Ma Shan Zheng", "KaiTi", cursive',t.fillStyle="rgba(91,76,59,.65)",t.fillText(`\u6765\u81EA ${a}`,n/2+16,r/2+68)),this.tagTex.needsUpdate=!0}updateLidTextures(){var n;if(!this.design)return;let e=xn(this.design.lid),t=this.paperTextures[e.key];if(t&&(this.lidTopMat.map=t,this.lidTopMat.color.set(16777215),this.lidTopMat.needsUpdate=!0),this.design.photo){let r=new Image;r.onload=()=>{let s=Ln(1024,1024),a=s.getContext("2d");a.fillStyle=e.base,a.fillRect(0,0,1024,1024);let o=54,c=1024-o*2,l=Math.max(c/r.width,c/r.height),h=r.width*l,u=r.height*l;a.save(),a.shadowColor="rgba(40,20,10,.28)",a.shadowBlur=18,a.shadowOffsetY=6,a.fillStyle="#fff",a.fillRect(o-14,o-14,c+28,c+28),a.restore(),a.save(),a.filter="contrast(1.1) saturate(1.08)",a.drawImage(r,o+(c-h)/2,o+(c-u)/2,h,u),a.restore();let d=new zt(s);d.colorSpace=Ve,this.lidTopMat.map=d,this.lidTopMat.color.set(14211288),this.lidTopMat.needsUpdate=!0},r.src=this.design.photo}if(this.lidInnerTex){let r=this.lidInnerTex.image,s=r.getContext("2d"),a=r.width,o=r.height;s.clearRect(0,0,a,o),s.fillStyle=e.base,s.fillRect(0,0,a,o),s.fillStyle="#fffdf8",s.fillRect(38,38,a-76,o-76),(n=this.textures.grain)!=null&&n.image&&(s.save(),s.globalAlpha=.1,s.globalCompositeOperation="multiply",s.drawImage(this.textures.grain.image,38,38,a-76,o-76),s.restore()),this.lidInnerTex.needsUpdate=!0}}buildShreds(e){var h,u,d,p;let t=_s(e),n=this.shredTex.image,r=n.width=1024,s=n.height=1024,a=n.getContext("2d");a.clearRect(0,0,r,s);let o=nd(1337);a.lineCap="round";for(let m=0;m<720;m++){let y=o()*r,f=o()*s,_=40+o()*150,g=o()*Mi,v=(o()-.5)*1.2;a.save(),a.translate(y,f),a.rotate(g),a.beginPath(),a.moveTo(-_/2,0),a.quadraticCurveTo(0,Math.sin(v)*_*.5,_/2,Math.cos(v)*8),a.strokeStyle=t.colors[Math.floor(o()*t.colors.length)],a.globalAlpha=.72+o()*.28,a.lineWidth=8+o()*10,a.stroke(),a.restore()}for(this.shredTex.needsUpdate=!0;this.shred3D.children.length;){let m=this.shred3D.children.pop();(u=(h=m.geometry)==null?void 0:h.dispose)==null||u.call(h),(p=(d=m.material)==null?void 0:d.dispose)==null||p.call(d)}let c=nd(4242),l=this.S;for(let m=0;m<90;m++){let y=[],f=(c()-.5)*(l-.5),_=(c()-.5)*(l-.5),g=.012+c()*.08;for(let w=0;w<4;w++)y.push(new A(f,g,_)),f+=(c()-.5)*.55,_+=(c()-.5)*.55,g+=(c()-.5)*.055,f=In(f,-l/2+.25,l/2-.25),_=In(_,-l/2+.25,l/2-.25);let v=new gi(y),x=new xi(v,14,.016+c()*.012,5,!1),E=new Xe({color:t.colors[Math.floor(c()*t.colors.length)],roughness:.9,metalness:0}),M=new xe(x,E);M.castShadow=!1,M.receiveShadow=!0,this.shred3D.add(M)}}buildTools(){let e=new et,t=Ln(512,256),n=t.getContext("2d");n.fillStyle="#f7f5ef",n.fillRect(0,0,512,256),n.fillStyle="#2f56c8",n.fillRect(0,0,512,52),n.fillRect(0,204,512,52),n.fillStyle="#f4c933",n.fillRect(0,52,512,18),n.fillRect(0,186,512,18),n.font="700 108px Arial",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#2246b8",n.fillText("glue",256,132);let r=new zt(t);r.colorSpace=Ve;let s=new xe(new cn(.23,.23,1.25,40,1,!0),new Xe({map:r,roughness:.45,metalness:0}));s.rotation.z=Math.PI/2,e.add(s);let a=new xe(new cn(.245,.235,.36,32),new Xe({color:2838980,roughness:.42,metalness:0}));a.rotation.z=Math.PI/2,a.position.x=.78,e.add(a);let o=new xe(new cn(.235,.235,.12,32),new Xe({color:15328472,roughness:.6}));o.rotation.z=Math.PI/2,o.position.x=-.68,e.add(o),e.position.set(1.7,.26,1.5),e.rotation.y=-.5,e.rotation.z=.04,e.userData.baseScale=1.25,e.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),this.scene.add(e),this.tools.glue=e,e.visible=!1,this.addContactShadow(e,1.9,1,.4);let c=new et,l=new Xe({color:15696753,roughness:.56,metalness:.02}),h=new Xe({color:15988213,roughness:.46,metalness:.08}),u=1.1,d=.185,p=1.46,m=.99,y=.24,f=.72,_=.12,g=new yi;g.moveTo(-p/2,0),g.lineTo(-p/2,m-_),g.quadraticCurveTo(-p/2,m,-p/2+_,m),g.lineTo(p/2-_,m),g.quadraticCurveTo(p/2,m,p/2,m-_),g.lineTo(p/2,0),g.lineTo(p/2-y,0),g.lineTo(p/2-y,f),g.lineTo(-p/2+y,f),g.lineTo(-p/2+y,0),g.closePath();let v=new Qi(g,{depth:.16,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:10}),x=new xe(v,l);x.position.z=-.26,c.add(x);let E=15,M=.036,w=(()=>{let D=E*8,W=[],I=[];for(let N=0;N<=4;N++){let O=-u/2+u*N/4;for(let B=0;B<=D;B++){let $=B/D*Mi,ee=d*(1-M+M*Math.cos(E*$));W.push(O,Math.cos($)*ee,Math.sin($)*ee)}}for(let N=0;N<4;N++)for(let O=0;O<D;O++){let B=N*(D+1)+O,$=B+D+1;I.push(B,$,B+1,B+1,$,$+1)}let X=new Ze;return X.setAttribute("position",new Se(W,3)),X.setIndex(I),X.computeVertexNormals(),X})(),L=new et;L.position.y=d;let P=new xe(w,h);L.add(P);let U=d*.995;for(let b of[-1,1]){let D=new xe(new qr(U,40),h);D.rotation.y=b*Math.PI/2,D.position.x=b*u/2,L.add(D)}c.add(L);let k=new xe(new cn(.028,.028,.2,14),h);k.rotation.z=Math.PI/2,k.position.set(u/2+.08,d,0),c.add(k);let R=new xe(new cn(.058,.058,.1,18),h);R.rotation.z=Math.PI/2,R.position.set(u/2+.21,d,0),c.add(R),c.position.set((ft.sealStart+ft.half)/2,.021,0),c.userData.baseScale=1,c.userData.spinner=L,c.userData.rollerR=d,c.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),this.scene.add(c),this.tools.crimper=c,c.visible=!1,this.addContactShadow(c,2.2,1.3,.34);let z=new et,H=new Xe({color:10870485,roughness:.34,metalness:.12}),Q=new Xe({color:9423181,roughness:.42,metalness:.04}),oe=new Xe({color:13227732,roughness:.34,metalness:.45}),V=(()=>{let N=Math.floor(16.343434343434343),O=S=>.16*(1-.38*Math.pow(S/2,2)),B=new yi;B.moveTo(-.16,.157);for(let S=1;S<=N;S++)B.lineTo(-.16+(S%2?-.0455:.0455),.157+S*.099);let $=.157+N*.099;B.lineTo(-.16,$+.032),B.quadraticCurveTo(-.16+.008,2+.016,(-.16+O(2))/2,2+.02),B.quadraticCurveTo(O(2),2,O(2-.16),2-.16);for(let S=2-.29;S>.157+.032;S-=.128)B.lineTo(O(S),S);B.lineTo(O(.157),.157);let ee=Math.atan2(.157,O(.157));return B.absarc(0,0,.225,ee,-Math.PI-Math.atan2(.157,.16),!0),B.closePath(),new Qi(B,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:12})})(),j=(b,D,W,I,X)=>{let N=new et;N.position.set(b,D,0);let O=(W+I)*.11,B=new xe(new $r((W+I)/2-O,O,12,40),Q);B.scale.set(W/I,1,1),B.rotation.z=X,N.add(B);let $=0,ee=-.12,S=b-$,re=D-ee,q=Math.hypot(S,re)*.8,Y=new xe(new It(.075,q,.05),Q);return Y.position.set($+S*.42,ee+re*.42,0),Y.rotation.z=Math.atan2(-S,re),N.add(Y),N},K=b=>{let D=new et,W=new xe(V,H);return W.scale.x=b,W.position.z=b*.035,D.add(W),D.add(j(b>0?-.55:.47,b>0?-1.28:-1.16,b>0?.3:.24,b>0?.37:.255,b>0?.38:0)),D},G=K(1),Z=K(-1);z.add(G),z.add(Z),z.userData.arms=[G,Z];let ce=new xe(new cn(.095,.095,.17,24),oe);ce.rotation.x=Math.PI/2,z.add(ce);let T=new Bt().setFromRotationMatrix(new Ae().makeBasis(new A(-.795601620036366,.6058201566434628,0),new A(.6058201566434628,.795601620036366,0),new A(0,0,-1)));z.userData.baseQ=T,z.userData.flipQ=new Bt().setFromAxisAngle(new A(0,1,0),Math.PI).multiply(T),z.position.set(ft.half-ft.depth/2,1.37,0),z.quaternion.copy(T),z.userData.baseScale=1,z.traverse(b=>{b.isMesh&&(b.castShadow=!0,b.receiveShadow=!0)}),this.scene.add(z),this.tools.shears=z,z.visible=!1,this.addContactShadow(z,1.2,1,.28)}resize(){let e=this.container.clientWidth||1,t=this.container.clientHeight||1;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;let n=e/t;this.camera.fov=n<.7?46:n<1?42:33,this.camera.updateProjectionMatrix(),this.state&&this.applyLayout()}screenToNdc(e){let t=this.container.getBoundingClientRect();return new le((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1)}pointerDownEvent(e){this.ready&&(this.pointerDown=!0,this.downAt={x:e.clientX,y:e.clientY,t:performance.now()},this.drag={x:e.clientX,y:e.clientY,moved:0},this.container.dataset.over="grabbing",this.onPointer({type:"down",x:e.clientX,y:e.clientY,step:this.step,mode:this.mode}))}pointerMoveEvent(e){if(this.ready)if(this.pointerDown&&this.drag){let t=e.clientX-this.drag.x,n=e.clientY-this.drag.y;this.drag.x=e.clientX,this.drag.y=e.clientY,this.drag.moved+=Math.hypot(t,n),this.onPointer({type:"move",dx:t,dy:n,moved:this.drag.moved,x:e.clientX,y:e.clientY,step:this.step,mode:this.mode})}else{let t=this.pick(e);this.container.dataset.over=t?this.mode==="box"||this.mode==="lid"?"pick":"grab":""}}pointerUpEvent(e){var r;if(!this.ready)return;let t=this.pointerDown,n=((r=this.drag)==null?void 0:r.moved)||0;if(this.pointerDown=!1,this.drag=null,this.container.dataset.over="",!!t&&(this.onPointer({type:"up",moved:n,x:e.clientX,y:e.clientY,step:this.step,mode:this.mode}),n<8)){let s=this.pick(e);s&&(s.type==="candy"?this.onCandyPick(s.index):s.type==="lid"&&this.onLidPick())}}pick(e){let t=new Ra;if(t.setFromCamera(this.screenToNdc(e),this.camera),this.mode==="box"){let n=this.miniCandies.filter(s=>s.visible).map(s=>s.userData.mesh),r=t.intersectObjects(n,!1);if(r.length)return{type:"candy",index:r[0].object.parent.userData.candyIndex}}return this.mode==="lid"&&t.intersectObject(this.lidBoard,!1).length?{type:"lid"}:null}setDesign(e,{rebuild:t=!1}={}){let n=this._prevDesign||null;if(this.design=e,this._prevDesign={...e},!!this.lidTopMat&&((!n||n.lid!==e.lid||n.photo!==e.photo)&&this.updateLidTextures(),(!n||n.ribbon!==e.ribbon||t)&&this.buildRibbon(),(!n||n.filler!==e.filler||t)&&this.buildShreds(e.filler),this.drawTag(),this.box)){let r=xn(e.lid),s=this.paperTextures[r.key];this.pinkMat.color.set(s?16777215:r.base),this.pinkMat.map=s||null,this.pinkMat.needsUpdate=!0}}setWish(e){this.currentWish=e,this.drawSlip(e),this.readSlipTex&&this.drawReadSlip(e)}registerPaper(e,t){return new Promise(n=>{let r=new Image;r.onload=()=>{let s=new Et(r);s.needsUpdate=!0,s.colorSpace=Ve,s.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),this.paperTextures[e]=s,this.backTextures[e]=this.makeBackTexture({back:"#fbf6ee",print:!1,card:"#e8e4da"}),this.paperKey===e&&(this.sheetFrontMat.map=s,this.sheetFrontMat.color.set(16777215),this.sheetFrontMat.needsUpdate=!0,this.candyMat.map=s,this.candyMat.color.set(16777215),this.candyMat.needsUpdate=!0),n(s)},r.onerror=()=>n(null),r.src=t})}setState(e){this.state=e,this.mode=e.mode||"craft",this.step=e.step||"write",this.progress=e.progress||0,this.activeIndex=e.activeIndex||0,this.doneCandies=e.doneCandies||[];let t=e.candy||{paper:this.paperKey,sticker:this.stickerKey,wish:""};if(t.paper!==this.paperKey){this.paperKey=t.paper;let n=this.paperTextures[this.paperKey];this.sheetFrontMat.map=n||null,this.sheetFrontMat.color.set(n?16777215:xn(this.paperKey).base),this.sheetFrontMat.needsUpdate=!0,this.candyMat.map=n||null,this.candyMat.color.set(n?16777215:xn(this.paperKey).base),this.candyMat.needsUpdate=!0}t.sticker!==this.stickerKey&&this.setCandySticker(t.sticker),t.wish!==this.currentWish&&this.setWish(t.wish||""),e.design&&e.design!==this.design&&this.setDesign(e.design),this.applyLayout()}applyLayout(){let e=qe(this.step),t=qe("paper"),n=qe("roll"),r=qe("pinch"),s=qe("crimp"),a=qe("cut"),o=qe("sticker"),c=qe("box"),l=this.mode==="craft",h=this.mode==="box"||this.mode==="lid",u=this.progress;this.step!==this._animStep&&(this._animStep=this.step,this.animProgress=0);let d=new A(3.45,0,-3.35),p=1.45;l&&e>=t&&(d.set(4.4,0,-3.2),p=1.45),h&&(d.set(0,0,.2),p=2.25),this.layout.box={pos:d,scale:p};let y=l&&e<=qe("slip")?1:.001;this.layout.slip={scale:y,pos:new A(0,.02,-.22)};let f=.001,_=new A(0,.025,.1),g=1;l&&e>=t&&e<=n&&(f=1),this.layout.sheet={scale:f,yScale:g,pos:_};let v=.001;l&&e>=r&&e<=c&&(v=1),l&&e===n&&(v=xt(.88,.99,u)),h&&(v=.001);let x=Q=>{if(Q<=0)return[0,0];if(Q>=1)return[1,1];let oe=Ua(Q*2);return[Ua((Q-.5)*2),oe]},E=0,M=0,w=0,L=0,P=0,U=0,k=0;e>r||e===c?(E=1,M=1):e===r&&([E,M]=x(u)),e>s||e===c?(w=1,L=1):e===s&&([w,L]=x(u)),e>a||e===c?(P=1,U=1):e===a&&([P,U]=x(u)),e>o||e===c?k=1:e===o&&(k=this.progress),e<r&&(k=0),this.targetParams={pinchL:E,pinchR:M,crimpL:w,crimpR:L,cutL:P,cutR:U,sticker:k,roll:e===n?u:1};let R=Ua(Math.min(E,M)),z=l&&e===n?1.047:1.047+(.015-1.047)*R,H=l&&e===n?-(ns/2)*(1-Ua(u)):.15;this.layout.candy={scale:v,pos:new A(0,z,H)},this.lidTarget.open=this.mode!=="lid",this.mode==="box"&&(this.lidTarget.open=!0),this.layout.glue={show:l&&e===qe("glue")},this.layout.crimper={show:l&&e===qe("crimp")},this.layout.shears={show:l&&e===qe("cut")},this.sheetFlip=l&&e===qe("glue")?1:0,this.layout.mini=this.mode==="box"}updateMiniCandies(){let e=(this.doneCandies||[]).filter(t=>t.step==="done"||t.done);for(let t=0;t<this.miniCandies.length;t++){let n=this.miniCandies[t],r=e[t];if(!r||!this.layout.mini){n.visible=!1;continue}n.visible=!0;let s=e.length===1?1:e.length<=4?2:3,a=Math.ceil(e.length/s),o=t%s,c=Math.floor(t/s),l=Math.min(s,e.length-c*s),h=e.length>8?.82:1,u=.46*h,d=this.S/2-this.TH-u-.015,p=f=>Math.max(-d,Math.min(d,f)),m=p((o-(l-1)/2)*(this.S*.25)),y=p((c-(a-1)/2)*(this.S*.23));if(n.position.set(m,this.H*.84+t%3*.015,y),n.rotation.set(0,t*2.399%Mi,.02),n.userData.material.map!==this.paperTextures[r.paper]&&(n.userData.material.map=this.paperTextures[r.paper]||null,n.userData.material.needsUpdate=!0),n.scale.setScalar(h),n.userData.sticker.visible=r.sticker!=="none",r.sticker!=="none"&&n.userData.stickerKey!==r.sticker){let f=this.miniStickerTex[r.sticker];f||(f=new zt(Ms(r.sticker,128)),f.colorSpace=Ve,this.miniStickerTex[r.sticker]=f),n.userData.stickerKey=r.sticker,n.userData.sticker.material.map=f,n.userData.sticker.material.needsUpdate=!0}}}tick(){var y,f;let e=performance.now(),t=Math.min(.05,(e-this.last)/1e3);if(this.last=e,this.t+=t,!this.ready)return;this.animProgress=In(Ut(this.animProgress,this.progress,10,t),0,1);let n=this.animProgress,r=(_,g)=>{_.position.x=Ut(_.position.x,g.x,9,t),_.position.y=Ut(_.position.y,g.y,9,t),_.position.z=Ut(_.position.z,g.z,9,t)},s=(_,g)=>{let v=Ut(_.scale.x,g,9,t);_.scale.setScalar(Math.max(1e-4,v))};if(this.layout.slip){s(this.slip,this.layout.slip.scale),r(this.slip,this.layout.slip.pos);let _=this.step==="slip";_?this.updateSlipRoll(n):this._slipP>0&&this.updateSlipRoll(0),this.slip.visible=this.slip.scale.x>.01&&(this.step==="write"||_)}if(this.layout.sheet){let _=this.layout.sheet.scale;this.sheet.scale.x=Ut(this.sheet.scale.x,_,9,t),this.sheet.scale.z=Ut(this.sheet.scale.z,_*this.layout.sheet.yScale,10,t),this.sheet.scale.y=1,r(this.sheet,this.layout.sheet.pos);let g=this.step==="roll";g?this.updateSheetRoll(n):this._sheetP>0&&this.updateSheetRoll(0);let v=this.sheet.scale.x>.01;if(g){let E=xt(.86,.985,n);this.layout.candy.scale=E,E>.985&&(v=!1)}this.sheet.visible=v;let x=this.sheetFlip?this.backTextures[this.paperKey]:this.paperTextures[this.paperKey];x&&this.sheetFrontMat.map!==x&&(this.sheetFrontMat.map=x,this.sheetFrontMat.color.set(16777215),this.sheetFrontMat.needsUpdate=!0)}this.layout.candy&&(s(this.candy,this.layout.candy.scale),r(this.candy,this.layout.candy.pos),this.candy.visible=this.candy.scale.x>.01,this.candyShadow&&(this.candyShadow.position.y=.002-this.candy.position.y,this.candyShadow.material.opacity=.42*xt(.35,.85,this.candy.scale.x))),this.layout.box&&(s(this.box,this.layout.box.scale),r(this.box,this.layout.box.pos));let a=this.targetParams,o=!1;for(let _ of["pinchL","pinchR","crimpL","crimpR","cutL","cutR","sticker"]){let g=Ut(this.candyParams[_],a[_],_==="pinchL"||_==="pinchR"?9:12,t);Math.abs(g-this.candyParams[_])>5e-4&&(o=!0),this.candyParams[_]=g}this.candyUniforms&&(this.candyUniforms.uCut.value.set(this.candyParams.cutL,this.candyParams.cutR),this.candyUniforms.uCrimp.value.set(this.candyParams.crimpL,this.candyParams.crimpR)),o&&this.rebuildCandy();let c=In(this.candyParams.sticker,0,1);this.stickerPlane.scale.setScalar(1+.18*(1-c)),this.stickerPlane.position.set(.01*(1-c),.3*(1-c),-.02*(1-c)),this.stickerPlane.rotation.set(0,(1-c)*.25,0),this.stickerPlane.visible=this.stickerKey!=="none"&&c>.005;let l=this.lidTarget.open,h=l?{x:0,y:.08,z:-1.5,rx:1.52}:{x:0,y:this.H+.038,z:0,rx:0};this.lid.position.x=Ut(this.lid.position.x,h.x,6,t),this.lid.position.y=Ut(this.lid.position.y,h.y,6,t),this.lid.position.z=Ut(this.lid.position.z,h.z,6,t),this.lid.rotation.x=Ut(this.lid.rotation.x,h.rx,6,t),this.ribbonGroup.visible=!l&&((y=this.design)==null?void 0:y.ribbon)!=="none",this.ribbonGroup.visible&&(this.ribbonGroup.position.y=Ut(this.ribbonGroup.position.y,0,6,t));for(let _ of["glue","crimper","shears"]){let g=this.tools[_],v=(f=this.layout[_])==null?void 0:f.show;if(!g)continue;let x=g.userData.baseScale||1,E=v?x:.001,M=Ut(g.scale.x,E,8,t);g.scale.setScalar(Math.max(1e-4,M)),g.visible=M>.01}let u=this.tools.glue;if(u&&this.step==="glue"){let _=n;u.position.set(-2.3+4.6*_,.29+Math.sin(_*16)*.012,1.5+Math.sin(_*7)*.04),u.rotation.set(-.03,-.18,.04+Math.sin(_*10)*.025)}let d=_=>_<.5?{side:1,t:_*2}:{side:0,t:(_-.5)*2},p=this.tools.crimper;if(p&&this.step==="crimp"){let{side:_,t:g}=d(n),v=In(g,0,1),x=(_?1:-1)*((ft.sealStart+ft.half)/2),E=-Na+2*Na*v,M=xt(0,.07,v)*(1-xt(.93,1,v));p.position.set(x,.021-.008*M,E),p.rotation.set(0,_?0:Math.PI,0),p.userData.spinner&&(p.userData.spinner.rotation.x=-E/(p.userData.rollerR||.185))}let m=this.tools.shears;if(m&&this.step==="cut"){let{side:_,t:g}=d(n),v=In(g,0,1),x=.05+.2*(.5+.5*Math.sin(v*3*Mi)),E=m.userData.arms;E&&(E[0].rotation.y=x,E[1].rotation.y=-x);let M=ft.half-ft.depth/2,w=Da-2*Da*v;m.position.set((_?1:-1)*M,1.37,w),m.quaternion.copy(_?m.userData.baseQ:m.userData.flipQ)}if(this.updateMiniCandies(),this.glueMark){let _=this.step==="glue"?n:0;this.glueMark.visible=_>.01,this.glueMark.scale.x=Math.max(.001,_),this.glueMark.position.x=-2.45+2.45*_}this.candy.visible&&(this.candy.rotation.z=Math.sin(this.t*.8)*.004),this.renderer.render(this.scene,this.camera)}};var he=(i,e=document)=>e.querySelector(i),vr=he("#app"),Ac=he("#stage"),pg=he("#hint"),hs=he("#actions"),kd=he("#steps"),Ne=new bs,Fv=Object.fromEntries(ht.map(i=>[i.key,i.name])),Dc=i=>(i&&i.startsWith("own-")?F.ownPapers.find(e=>e.key===i):null)||xn(i),Kd=i=>{let e=i&&i.startsWith("own-")?F.ownPapers.find(t=>t.key===i):null;return e?e.data:`assets/papers/${Dc(i).key}.webp`},$a=i=>Dc(i).name;function Nc(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return`own-${(e>>>0).toString(16).padStart(8,"0")}`}var F={candies:[Rr(0)],active:0,design:{...Sr},mode:"craft",progress:0,completing:!1,viewer:!1,link:null,fullLink:null,linkShort:!1,makingLink:!1,linkStamp:null,photoOmitted:!1,papersSwapped:!1,ownPapers:[],readIndex:-1,draftWish:""},nt=()=>F.candies[Math.min(F.active,F.candies.length-1)],$d=()=>{let i=nt();return i.step==="done"?ht.length:qe(i.step)},Oc=i=>{var e;return!!((e=ht.find(t=>t.key===i))!=null&&e.hand)},Hd=0;function ds(i){let e=he("#toast");e.textContent=i,e.dataset.on="1",clearTimeout(Hd),Hd=setTimeout(()=>{delete e.dataset.on},2200)}var Mt=new Oa(Ac,{sound:Ne,onReady:async()=>{vr.dataset.ready="1";try{await document.fonts.load('64px "Ma Shan Zheng"'),await document.fonts.ready}catch{}Mt.setDesign(F.design,{rebuild:!0}),Mt.setWish(nt().wish||""),Je()},onFail:i=>{let e=document.createElement("div");e.className="wc-fail";let t=document.createElement("p");if(t.textContent="3D \u573A\u666F\u6CA1\u80FD\u542F\u52A8\u3002\u6362\u4E00\u4E2A\u6D4F\u89C8\u5668\uFF08Safari \u6216 Chrome\uFF09\u518D\u6253\u5F00\u8BD5\u8BD5\uFF0C\u6216\u8005\u70B9\u4E0B\u9762\u91CD\u8BD5\u3002",e.appendChild(t),i&&i.message){let r=document.createElement("p");r.className="wc-fail-detail",r.textContent=String(i.message).slice(0,120),e.appendChild(r)}let n=document.createElement("button");n.type="button",n.textContent="\u91CD\u8BD5",n.addEventListener("click",()=>location.reload()),e.appendChild(n),Ac.innerHTML="",Ac.appendChild(e)},onCandyPick:i=>{F.mode==="box"&&Rg(i)},onLidPick:()=>{F.mode==="lid"&&us()},onPointer:i=>Tg(i)}),fg=4800,mg=[[240,.5],[220,.48],[200,.46],[180,.44],[160,.4],[145,.36],[130,.33],[115,.3],[100,.28]],gg=[[300,.66],[220,.56],[170,.46],[130,.38]];function Lc(i){let e="";for(let n=0;n<i.length;n+=32768)e+=String.fromCharCode.apply(null,i.subarray(n,n+32768));return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Qd(i){let e=i.replace(/-/g,"+").replace(/_/g,"/"),t=atob(e+"=".repeat((4-e.length%4)%4)),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function vg(i){return Lc(new TextEncoder().encode(i))}function Gd(i){return new TextDecoder().decode(Qd(i))}var Rc=null;function ep(){return Rc||(Rc=Promise.resolve().then(()=>(zd(),Bd))),Rc}async function Ja(i){let e=JSON.stringify(i);if(typeof CompressionStream=="function")try{let t=new Blob([e]).stream().pipeThrough(new CompressionStream("gzip")),n=await new Response(t).arrayBuffer();return"z"+Lc(new Uint8Array(n))}catch(t){console.warn(t)}try{let{gzipSync:t}=await ep();return"z"+Lc(t(new TextEncoder().encode(e)))}catch(t){console.warn(t)}return"j"+vg(e)}async function yg(i){if(i[0]==="z"){let e=Qd(i.slice(1));if(typeof DecompressionStream=="function")try{let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip")),r=await new Response(n).arrayBuffer();return JSON.parse(new TextDecoder().decode(r))}catch(n){console.warn(n)}let{gunzipSync:t}=await ep();return JSON.parse(new TextDecoder().decode(t(e)))}return i[0]==="j"?JSON.parse(Gd(i.slice(1))):JSON.parse(Gd(i))}function _g(i,e,t){return new Promise(n=>{let r=new Image;r.onload=()=>{try{let s=Math.min(1,e/Math.max(r.width,r.height)),a=Math.max(1,Math.round(r.width*s)),o=Math.max(1,Math.round(r.height*s)),c=document.createElement("canvas");c.width=a,c.height=o,c.getContext("2d").drawImage(r,0,0,a,o);let l=c.toDataURL("image/webp",t);l.startsWith("data:image/webp")||(l=c.toDataURL("image/jpeg",t)),n(l.length<i.length?l:i)}catch{n(i)}},r.onerror=()=>n(i),r.src=i})}function xg(i,e,t){return new Promise(n=>{let r=new Image;r.onload=()=>{try{let s=Math.min(r.width,r.height),a=Math.max(1,Math.min(e,s)),o=document.createElement("canvas");o.width=a,o.height=a,o.getContext("2d").drawImage(r,(r.width-s)/2,(r.height-s)/2,s,s,0,0,a,a);let c=o.toDataURL("image/webp",t);c.startsWith("data:image/webp")||(c=o.toDataURL("image/jpeg",t)),n(c)}catch{n("")}},r.onerror=()=>n(""),r.src=i})}async function Mg(i,e){let t={},n=[];for(let r of F.ownPapers){let s=await _g(r.data,i,e);t[r.key]=Nc(s),n.push(s)}return{remap:t,papers:n}}async function bg(i,e){if(!i.papers.length)return{data:i,dropped:!1};for(let[t,n]of gg){let{remap:r,papers:s}=await Mg(t,n),a={...i,papers:s,candies:i.candies.map(o=>r[o.paper]?{...o,paper:r[o.paper]}:o)};if((await Ja(a)).length<=Math.max(e,1))return{data:a,dropped:!1}}return{data:{...i,papers:[],candies:i.candies.map(t=>t.paper&&t.paper.startsWith("own-")?{...t,paper:"candy-stripes"}:t)},dropped:!0}}async function Sg(){let i=location.hash.match(/^#box=(.+)$/);if(!i)return!1;try{let e=await yg(i[1]),t=ih(e),n=(Array.isArray(e.papers)?e.papers:[]).filter(r=>typeof r=="string"&&/^data:image\/(jpeg|webp|png);base64,/.test(r)).map(r=>({key:Nc(r),data:r}));return F.ownPapers=n,F.design={to:t.to,from:t.from,lid:t.lid,ribbon:t.ribbon,filler:t.filler,photo:t.photo||""},F.candies=t.candies.map((r,s)=>({...Rr(s),wish:r.wish,paper:r.paper,sticker:r.sticker,step:"done",uid:`v${s}`})),F.active=0,F.mode="lid",F.viewer=!0,!0}catch(e){return console.warn(e),!1}}var tt={};function wg(){kd.innerHTML="",ht.forEach((i,e)=>{let t=document.createElement("li");t.className="wc-step",t.dataset.step=i.key,t.dataset.state="later";let n=document.createElement("button");n.type="button",n.className="wc-step-head",n.innerHTML=`<span class="wc-dot">${e+1}</span><span class="wc-step-name">${i.name}</span><span class="wc-step-sub"></span>`,n.addEventListener("click",()=>{(t.dataset.state==="done"||t.dataset.state==="now")&&Cc(i.key)});let r=document.createElement("div");if(r.className="wc-step-body",i.key==="write"){let s=document.createElement("label");s.className="wc-field",s.innerHTML=`<span>\u5199\u5728\u7EB8\u6761\u4E0A\uFF0C\u5F85\u4F1A\u513F\u5377\u8FDB\u7CD6\u679C\u91CC<i>0/${Wt.wish}</i></span>`;let a=document.createElement("textarea");a.rows=3,a.maxLength=Wt.wish,a.placeholder="\u613F\u4F60\u6BCF\u5929\u90FD\u5F00\u5FC3",a.setAttribute("aria-label","\u613F\u671B"),a.addEventListener("input",()=>{let o=nt();o.wish=a.value.slice(0,Wt.wish),F.draftWish=o.wish,s.querySelector("i").textContent=`${o.wish.length}/${Wt.wish}`,tt.write&&(tt.write.sub.textContent=o.wish.trim()),Mt.setWish(o.wish),wi(),Nn()}),a.addEventListener("focus",()=>{nt().step!=="write"&&Cc("write")}),r.appendChild(s),r.appendChild(a),tt.write={li:t,head:n,body:r,sub:n.querySelector(".wc-step-sub"),ta:a,counter:s.querySelector("i")}}else if(i.key==="paper"){let s=document.createElement("div");s.className="wc-papers",s.setAttribute("role","radiogroup"),s.setAttribute("aria-label","\u7CD6\u679C\u7684\u7CD6\u7EB8");let a=document.createElement("p");a.className="wc-step-go",a.innerHTML='<span class="wc-pick"></span>',r.appendChild(s),r.appendChild(a),tt.paper={li:t,head:n,body:r,sub:n.querySelector(".wc-step-sub"),grid:s,pick:a.querySelector(".wc-pick")}}else if(i.key==="sticker"){let s=document.createElement("div");s.className="wc-stickers",s.setAttribute("role","radiogroup"),s.setAttribute("aria-label","\u7CD6\u679C\u4E0A\u7684\u8D34\u7EB8");let a=document.createElement("p");a.className="wc-step-go",a.innerHTML='<span class="wc-pick"></span>',r.appendChild(s),r.appendChild(a),tt.sticker={li:t,head:n,body:r,sub:n.querySelector(".wc-step-sub"),grid:s,pick:a.querySelector(".wc-pick")}}else{let s=document.createElement("p");s.className="wc-how",s.textContent=i.how||"",r.appendChild(s),tt[i.key]={li:t,head:n,body:r,sub:n.querySelector(".wc-step-sub"),how:s}}t.appendChild(n),t.appendChild(r),kd.appendChild(t)})}function Fc(){var t;let i=nt(),e=i.step==="done"?ht.length:qe(i.step);if(ht.forEach((n,r)=>{let s=tt[n.key];if(!s)return;let a=i.step==="done"||r<e?"done":r===e?"now":"later";s.li.dataset.state=a,s.head.disabled=a==="later",a==="now"?s.head.setAttribute("aria-current","step"):s.head.removeAttribute("aria-current");let o="";a==="done"&&(n.key==="write"?o=i.wish.trim():n.key==="paper"?o=$a(i.paper):n.key==="sticker"&&(o=i.sticker==="none"?"\u4E0D\u8D34":lo(i.sticker).name)),s.sub.textContent=o}),tt.write){let n=tt.write.ta;document.activeElement!==n&&(n.value=i.wish),tt.write.counter.textContent=`${i.wish.length}/${Wt.wish}`}tt.paper&&e===qe("paper")&&tp(),tt.sticker&&e===qe("sticker")&&np(),tt.paper&&(tt.paper.pick.textContent=$a(i.paper)),tt.sticker&&(tt.sticker.pick.textContent=i.sticker==="none"?"\u4E5F\u53EF\u4EE5\u4EC0\u4E48\u90FD\u4E0D\u8D34":`${lo(i.sticker).name} \xB7 \u70B9\u4E00\u4E0B\u7CD6\u679C\u8D34\u4E0A\u53BB`),tt.box&&(tt.box.how.textContent=i.step==="box"?"\u5DF2\u7ECF\u505A\u597D\u4E86\u3002\u628A\u5B83\u653E\u8FDB\u76D2\u5B50\u91CC\u5427\u3002":"\u5168\u90E8\u505A\u597D\u4E86\uFF0C\u5728\u76D2\u5B50\u91CC\u3002"),(t=tt.write)==null||t.li.classList.toggle("wc-made",i.step==="done")}function tp(){let i=tt.paper;if(!i)return;let e=nt();i.grid.innerHTML="";let t=(r,s,a,o)=>{let c=document.createElement("button");c.type="button",c.className="wc-paper",c.setAttribute("role","radio"),c.setAttribute("aria-checked",e.paper===r?"true":"false"),c.title=s,c.setAttribute("aria-label",s),e.paper===r&&(c.dataset.on="true"),c.style.backgroundColor=o||"#eee",c.style.backgroundImage=`url(${a})`,c.addEventListener("click",()=>{e.paper=r,Mt.setState(eo()),tp(),Fc(),wi(),Ne.rustle()}),i.grid.appendChild(c)};for(let r of tn)t(r.key,r.name,`assets/papers/${r.key}-thumb.webp`,r.base);for(let r of F.ownPapers)t(r.key,"\u4F60\u7684\u7167\u7247",r.data,"#eee");let n=document.createElement("button");n.type="button",n.className="wc-paper wc-paper-own",n.title="\u7528\u4F60\u81EA\u5DF1\u7684\u7167\u7247\u5305\u7CD6\u679C",n.setAttribute("aria-label","\u7528\u4F60\u81EA\u5DF1\u7684\u7167\u7247\u5305\u7CD6\u679C"),n.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"></path></svg><span>\u4F60\u7684\u7167\u7247</span>',n.addEventListener("click",()=>he("#paperInput").click()),i.grid.appendChild(n)}function np(){let i=tt.sticker;if(!i)return;let e=nt();i.grid.innerHTML="";for(let t of wr){let n=document.createElement("button");if(n.type="button",n.className="wc-sticker",n.setAttribute("role","radio"),n.setAttribute("aria-checked",e.sticker===t.key?"true":"false"),n.title=t.name,n.setAttribute("aria-label",t.name),e.sticker===t.key&&(n.dataset.on="true"),t.key==="none")n.innerHTML="<span>\u4E0D\u8D34</span>";else{let r=document.createElement("img");r.src=uo(t.key),r.alt="",r.draggable=!1,n.appendChild(r)}n.addEventListener("click",()=>{e.sticker=t.key,Mt.setState(eo()),np(),Fc(),wi(),Ne.sticker()}),i.grid.appendChild(n)}}function Cc(i){let e=nt(),t=qe(i),n=e.step==="done"?ht.length:qe(e.step);t>n||(e.step=i,F.mode="craft",F.progress=0,F.completing=!1,Je(),kt())}function Qa(){let i=nt(),e=qe(i.step),t=ht[e+1];t?(i.step=t.key,F.progress=0,F.completing=!1,F.mode="craft",t.key==="box"&&Ne.chime()):(i.step="done",F.mode="box"),Je(),kt()}var Eg={pinch:1.1,crimp:2.2,cut:3.4};function Ic(){if(F.completing)return;let i=nt();if(!Oc(i.step)||F.mode!=="craft")return;F.completing=!0;let e=i.step;e==="slip"?Ne.slip():e==="glue"?Ne.glue():e==="roll"?Ne.roll():e==="pinch"?Ne.pinch():e==="crimp"?Ne.crimp():e==="cut"?Ne.snip():e==="sticker"&&Ne.sticker(),wi();let t=Eg[e];if(!t){F.progress=1,Je(),setTimeout(()=>{F.completing&&(F.completing=!1,Qa())},420);return}let n=F.progress||0,r=performance.now(),s=a=>{if(!F.completing)return;let o=Math.min(1,n+(1-n)*((a-r)/(t*1e3)));F.progress=o,Je(),o<1?requestAnimationFrame(s):(F.completing=!1,Qa())};requestAnimationFrame(s)}var Vd=0;function Tg(i){if(F.viewer||i.mode!=="craft")return;let e=nt();if(Oc(e.step)){if(i.type==="move"){if(F.completing)return;let t=Math.abs(i.dx)+Math.abs(i.dy);if(t<1)return;F.progress=Math.min(1,F.progress+t/330),Je(),wi();let n=performance.now();n-Vd>120&&(Vd=n,e.step==="glue"?Ne.glue():e.step==="cut"?Ne.snip():e.step==="crimp"?Ne.crimp():Ne.rustle()),F.progress>=1&&Ic()}i.type==="up"&&e.step==="sticker"&&i.moved<10&&!F.completing&&(F.progress=1,Je(),Ic())}}function wi(){let i=nt(),e=$d(),t=[];if(F.viewer){F.mode==="lid"?t.push({label:"\u6253\u5F00\u76D2\u76D6",primary:!0,action:us}):F.mode==="box"&&t.push({label:"\u76D6\u4E0A\u76D2\u76D6",primary:!0,action:Ka}),t.push({label:"\u81EA\u5DF1\u505A\u4E00\u76D2",quiet:!0,action:()=>{location.href=location.pathname}}),hs.innerHTML="";for(let n of t)Za(n);return}if(F.mode==="box"){t.push({label:"\u76D6\u4E0A\u76D2\u76D6",primary:!0,action:Ka}),t.push({label:"\u56DE\u5230\u7CD6\u679C",quiet:!0,action:Wd}),hs.innerHTML="";for(let n of t)Za(n);return}if(F.mode==="lid"){t.push({label:"\u6253\u5F00\u76D2\u76D6",primary:!0,action:us}),hs.innerHTML="";for(let n of t)Za(n);return}i.step==="write"?t.push({label:"\u628A\u5B83\u5377\u8D77\u6765",primary:!0,disabled:!i.wish.trim(),action:Qa}):i.step==="paper"?t.push({label:"\u7FFB\u8FC7\u6765",primary:!0,action:Qa}):i.step==="box"?t.push({label:"\u653E\u8FDB\u76D2\u5B50",primary:!0,action:Ag}):i.step==="done"?(t.push({label:"\u76D6\u4E0A\u76D2\u76D6",primary:!0,action:Ka}),t.push({label:"\u56DE\u5230\u7CD6\u679C",quiet:!0,action:Wd})):Oc(i.step)&&!F.completing&&t.push({label:"\u5E2E\u6211\u505A",quiet:!0,action:Ic}),i.step!=="done"&&e>0&&e<ht.length-1&&F.completing,i.step!=="done"&&F.mode==="craft"&&e>0&&t.push({label:"\u770B\u770B\u76D2\u5B50",quiet:!0,action:us}),hs.innerHTML="";for(let n of t)Za(n)}function Za(i){let e=document.createElement("button");e.type="button",e.textContent=i.label,e.className=i.primary?"wc-go":"wc-quiet",i.disabled&&(e.disabled=!0),e.addEventListener("click",i.action),hs.appendChild(e)}function ip(){var t;let i=nt(),e="";F.viewer?e=F.mode==="lid"?"\u70B9\u4E00\u4E0B\u76D2\u76D6\uFF0C\u628A\u5B83\u6253\u5F00":F.mode==="box"?"\u70B9\u4E00\u9897\u7CD6\u679C\uFF0C\u6495\u5F00\u770B\u770B":"\u7ED9\u4F60\u7684\u4E00\u76D2\u613F\u671B\u7CD6\u679C":F.mode==="box"?e="\u70B9\u4E00\u9897\u7CD6\u679C\uFF0C\u770B\u770B\u91CC\u9762\u7684\u613F\u671B":F.mode==="lid"?e="\u5B83\u5C31\u4F1A\u8FD9\u6837\u9001\u5230\u5BF9\u65B9\u624B\u91CC":i.step==="write"?e=i.wish.trim()?"\u7136\u540E\u628A\u5B83\u5377\u8D77\u6765":"\u5728\u7EB8\u6761\u4E0A\u5199\u4E0B\u613F\u671B":i.step==="done"?e="\u90FD\u505A\u597D\u4E86":e=((t=ht[qe(i.step)])==null?void 0:t.hint)||"",pg.textContent=e}function us(){F.mode="box",Je(),kt(),F.viewer&&zc(),Ne.lid()}function Ka(){F.mode="lid",Je(),kt(),F.viewer&&zc(),Ne.lid()}function Wd(){let i=nt();F.mode="craft",i.step==="done"&&(i.step="box"),F.progress=0,Je(),kt()}function Ag(){let i=nt();i.step="done",F.mode="box",F.progress=0,Je(),kt(),Ne.lid(),Ne.chime()}var yn=null;function Rg(i){let e=F.candies[i];if(!e)return;F.readIndex=i;let t=Kd(e.paper);he("#readHalfL").style.backgroundImage=`url("${t}")`,he("#readHalfR").style.backgroundImage=`url("${t}")`;let n=e.sticker!=="none"?uo(e.sticker):"";he("#readSticker").style.backgroundImage=n?`url("${n}")`:"none",he("#readSticker").style.display=n?"block":"none",he("#readWish").textContent=e.wish.trim()||"\uFF08\u8FD9\u9897\u7CD6\u679C\u91CC\u6CA1\u6709\u5199\u613F\u671B\uFF09",he("#readFrom").textContent=F.design.from?`\u6765\u81EA ${F.design.from}`:"";let r=he(".wc-read-card");delete r.dataset.torn,he("#readOverlay").hidden=!1,he("#tearBtn").hidden=!1,he("#rewrapBtn").hidden=!0,he("#readHint").textContent="\u628A\u4E24\u7AEF\u5F80\u5916\u62C9\uFF0C\u6495\u5F00\u7CD6\u679C",Ne.rustle(),setTimeout(()=>he("#readClose").focus(),30)}function Xd(){let i=he(".wc-read-card");!i||i.dataset.torn!==void 0||(i.dataset.torn="1",he("#tearBtn").hidden=!0,he("#rewrapBtn").hidden=!1,he("#readHint").textContent="\u613F\u671B\u5728\u8FD9\u91CC",Ne.tear())}function Cg(){let i=he(".wc-read-card");delete i.dataset.torn,he("#tearBtn").hidden=!1,he("#rewrapBtn").hidden=!0,he("#readHint").textContent="\u628A\u4E24\u7AEF\u5F80\u5916\u62C9\uFF0C\u6495\u5F00\u7CD6\u679C"}function Pc(){he("#readOverlay").hidden=!0,F.readIndex=-1}function rp(){let i=he("#lidSwatches");i.innerHTML="";for(let e of ao){let t=document.createElement("button");t.type="button",t.className="wc-paper",t.setAttribute("role","radio"),t.setAttribute("aria-checked",F.design.lid===e.key?"true":"false"),t.title=e.name,t.setAttribute("aria-label",e.name),F.design.lid===e.key&&(t.dataset.on="true"),t.style.backgroundColor=e.base,t.style.backgroundImage=`url(assets/papers/${e.key}-thumb.webp)`,t.addEventListener("click",()=>{F.design.lid=e.key,Mt.setDesign(F.design),Je(),rp(),_r(),Nn(),Ne.rustle()}),i.appendChild(t)}}function sp(){let i=he("#fillerChips");i.innerHTML="";for(let e of Er){let t=document.createElement("button");t.type="button",t.className="wc-chip",t.setAttribute("role","radio"),t.setAttribute("aria-checked",F.design.filler===e.key?"true":"false"),F.design.filler===e.key&&(t.dataset.on="true");let n=document.createElement("span");n.className="wc-shreds",n.setAttribute("aria-hidden","true"),n.style.background=`conic-gradient(${e.colors.map((r,s)=>`${r} ${s/e.colors.length*360}deg ${(s+1)/e.colors.length*360}deg`).join(", ")})`,t.appendChild(n),t.appendChild(document.createTextNode(e.name)),t.addEventListener("click",()=>{F.design.filler=e.key,Mt.setDesign(F.design),Je(),sp(),_r(),Nn(),Ne.rustle()}),i.appendChild(t)}}function Pg(i){return i.kind==="none"?"":i.kind==="check"?`repeating-linear-gradient(0deg, ${i.color} 0 7px, ${i.light} 7px 14px), repeating-linear-gradient(90deg, ${i.color} 0 7px, ${i.light} 7px 14px)`:`linear-gradient(135deg, ${i.dark} 0%, ${i.color} 26%, #fff9ee 46%, ${i.color} 62%, ${i.dark} 100%)`}function ap(){let i=he("#ribbonSwatches");i.innerHTML="";for(let e of Tr){let t=document.createElement("button");t.type="button",t.className="wc-ribbon",t.setAttribute("role","radio"),t.setAttribute("aria-checked",F.design.ribbon===e.key?"true":"false"),t.title=e.name,t.setAttribute("aria-label",e.name),F.design.ribbon===e.key&&(t.dataset.on="true"),e.key==="none"?(t.dataset.none="true",t.textContent="\u65E0"):t.style.backgroundImage=Pg(e),t.addEventListener("click",()=>{F.design.ribbon=e.key,Mt.setDesign(F.design),Je(),ap(),_r(),Nn(),Ne.rustle()}),i.appendChild(t)}}function Bc(){let i=he("#photoControl");if(i.innerHTML="",F.design.photo){let e=document.createElement("div");e.className="wc-photo-on";let t=document.createElement("span");t.className="wc-photo-thumb",t.style.backgroundImage=`url(${F.design.photo})`;let n=document.createElement("span");n.className="wc-photo-text",n.textContent="\u4F60\u7684\u7167\u7247\u5728\u76D2\u76D6\u4E0A";let r=document.createElement("button");r.type="button",r.className="wc-link",r.textContent="\u6362\u4E00\u5F20",r.addEventListener("click",()=>he("#photoInput").click());let s=document.createElement("button");s.type="button",s.className="wc-link",s.textContent="\u62FF\u6389",s.addEventListener("click",()=>{F.design.photo="",Mt.setDesign(F.design),Je(),Bc(),_r(),Nn()}),e.append(t,n,r,s),i.appendChild(e)}else{let e=document.createElement("button");e.type="button",e.className="wc-chip",e.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"></rect><circle cx="9" cy="10" r="1.6"></circle><path d="m4.5 17.5 4.8-4.6 3.4 3.1 2.6-2.3 4.2 3.8"></path></svg><span>\u628A\u4F60\u7684\u7167\u7247\u653E\u5728\u76D2\u76D6\u4E0A</span>',e.addEventListener("click",()=>he("#photoInput").click()),i.appendChild(e)}}function Nn(){let i=F.design,e=_s(i.filler).name,t=$a(i.lid),n=Ai(i.ribbon),r=`\u8EBA\u5728${e}\u7EB8\u5C51\u4E0A\uFF0C\u88C5\u5728${t}\u7684\u76D2\u5B50\u91CC`;i.photo&&(r+="\uFF0C\u76D2\u76D6\u4E0A\u662F\u4F60\u7684\u7167\u7247"),n.key!=="none"&&(r+=`\uFF0C\u7CFB\u7740${n.name}`),r+="\u3002",he("#designNote").textContent=r}function _r(){let i=nt(),e=F.candies.length>1,t=$d();he("#makeTitle").textContent=e?`\u5236\u4F5C\u7B2C ${F.active+1} \u9897\u7CD6\u679C`:"\u5236\u4F5C\u7CD6\u679C",he("#stepCounter").textContent=i.step==="done"?"\u505A\u597D\u4E86\uFF0C\u5728\u76D2\u5B50\u91CC":`\u7B2C ${Math.min(t+1,ht.length)} \u6B65\uFF0C\u5171 ${ht.length} \u6B65`,he("#madeNote").hidden=i.step!=="done",he("#finishForMe").hidden=!(t>0&&t<ht.length-1&&i.step!=="done"),he("#lidName").textContent=$a(F.design.lid)+(F.design.photo?"\uFF0C\u5E26\u7167\u7247":""),he("#ribbonName").textContent=Ai(F.design.ribbon).name,he("#tagLabel").textContent=F.design.ribbon==="none"?"\u5199\u7ED9\u8C01\uFF0C\u6765\u81EA\u8C01":"\u7CFB\u5728\u540A\u724C\u4E0A",he("#candyCount").textContent=`${F.candies.length} \u9897\u5728\u76D2\u5B50\u91CC`}function Lg(){let i=he("#candyList"),e=F.candies.length>1;if(i.hidden=!e,!e)return;let t=he("#sweets");t.innerHTML="",F.candies.forEach((n,r)=>{let s=document.createElement("div");s.className="wc-candy",r===F.active&&F.mode!=="box"&&F.mode!=="lid"&&(s.dataset.on="true");let a=document.createElement("button");a.type="button",a.className="wc-candy-pick",a.setAttribute("role","tab"),a.setAttribute("aria-selected",r===F.active?"true":"false");let o=document.createElement("span");o.className="wc-sweet",o.style.backgroundColor=Dc(n.paper).base||"#eee",o.style.backgroundImage=`url(${Kd(n.paper)})`;let c=document.createElement("span");if(c.className="wc-candy-name",c.textContent=n.wish.trim()||`\u7B2C ${r+1} \u9897\uFF1A\u8FD8\u6CA1\u5199\u613F\u671B`,a.append(o,c),n.step!=="done"){let l=document.createElement("span");l.className="wc-candy-state",l.textContent="\u5236\u4F5C\u4E2D",a.appendChild(l)}if(a.addEventListener("click",()=>{F.active=r,F.mode="craft",F.progress=0,n.step==="done"&&(n.step="box"),Je(),kt()}),s.appendChild(a),r===F.active){let l=document.createElement("button");l.type="button",l.className="wc-link",l.textContent="\u62FF\u51FA\u76D2\u5B50",l.setAttribute("aria-label",`\u628A\u7B2C ${r+1} \u9897\u7CD6\u679C\u62FF\u51FA\u76D2\u5B50`),l.addEventListener("click",()=>{F.candies.length<=1||(F.candies.splice(r,1),F.active=Math.min(F.active,F.candies.length-1),F.mode="craft",Je(),kt())}),s.appendChild(l)}t.appendChild(s)})}function Uc(){let i=F.design,e={v:1,to:i.to,from:i.from,lid:i.lid,ribbon:i.ribbon,filler:i.filler,candies:F.candies.map(t=>({wish:t.wish,paper:t.paper,sticker:t.sticker})),papers:F.ownPapers.map(t=>t.data)};return i.photo&&(e.photo=i.photo),e}var jd=new Map;function Ig(i){let e=typeof i=="string"?i.trim():"";return/^https?:\/\/\S+$/.test(e)?e.replace(/^http:\/\//i,"https://"):null}async function Ug(i){let e=new AbortController,t=setTimeout(()=>e.abort(),1e4);try{let n=await fetch("https://spoo.me/",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/x-www-form-urlencoded"},body:"url="+encodeURIComponent(i),signal:e.signal});if(!n.ok)return null;let r=await n.json();return Ig(r&&r.short_url)}catch{return null}finally{clearTimeout(t)}}async function Dg(i){if(i.length<160)return null;let e=jd.get(i);if(e)return e;for(let t=0;t<2;t+=1){t&&await new Promise(r=>setTimeout(r,900));let n=await Ug(i);if(n)return jd.set(i,n),n}return null}async function qd(){F.makingLink=!0,F.photoOmitted=!1,F.papersSwapped=!1;let i=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);yr();try{let e=location.origin+location.pathname,t=fg-e.length-5,n=Uc(),r=n.photo;if(delete n.photo,n.papers.length){let a=await bg(n,t-(r?1200:0));Object.assign(n,a.data),F.papersSwapped=a.dropped}let s=await Ja(n);if(r){let a="";for(let[o,c]of mg){let l=await xg(r,o,c);if(!l)break;let h=await Ja({...n,photo:l});if(h.length<=t){a=l,s=h;break}}a?n.photo=a:F.photoOmitted=!0}if(F.fullLink=`${e}#box=${s}`,F.link=(i?null:await Dg(F.fullLink))||F.fullLink,F.linkShort=F.link!==F.fullLink,!F.linkShort&&!i&&n.photo&&F.fullLink.length>1200){let a={...n};delete a.photo;let o=await Ja(a);o.length<s.length&&(F.fullLink=`${e}#box=${o}`,F.link=F.fullLink,F.photoOmitted=!0)}F.linkStamp=JSON.stringify(Uc())}catch(e){console.warn(e),F.link=null,F.fullLink=null,F.linkShort=!1}finally{F.makingLink=!1}yr(),ds(F.link?F.linkShort?"\u77ED\u94FE\u63A5\u5DF2\u751F\u6210":i?"\u5206\u4EAB\u94FE\u63A5\u5DF2\u751F\u6210":F.photoOmitted?"\u77ED\u94FE\u63A5\u6CA1\u54CD\u5E94\uFF0C\u5DF2\u6362\u6210\u4E0D\u5E26\u7167\u7247\u7684\u76F4\u94FE":"\u77ED\u94FE\u63A5\u670D\u52A1\u6CA1\u54CD\u5E94\uFF0C\u5148\u7528\u5B8C\u6574\u94FE\u63A5":"\u751F\u6210\u94FE\u63A5\u5931\u8D25\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21")}function yr(){if(F.viewer){he("#shareBar").hidden=!0;return}he("#shareBar").hidden=!1;let i=he("#shareContent"),e=F.candies.findIndex(r=>r.step!=="done"),t=e<0,n=nt();if(i.innerHTML="",F.makingLink){let r=document.createElement("button");r.type="button",r.className="wc-button wc-make",r.disabled=!0,r.textContent="\u6B63\u5728\u751F\u6210\u77ED\u94FE\u63A5\u2026",i.appendChild(r);return}if(t)if(F.link){let r=document.createElement("div");r.className="wc-done";let s=document.createElement("div");s.className="wc-url";let a=document.createElement("input");a.type="text",a.readOnly=!0,a.value=F.link,a.setAttribute("aria-label","\u5206\u4EAB\u94FE\u63A5"),a.addEventListener("focus",()=>a.select());let o=document.createElement("button");o.type="button",o.className="wc-button",o.textContent="\u590D\u5236",o.addEventListener("click",async()=>{let u=!1;try{await navigator.clipboard.writeText(a.value),u=!0}catch{try{a.focus(),a.select(),a.setSelectionRange(0,a.value.length),u=document.execCommand("copy")}catch{u=!1}}o.textContent=u?"\u5DF2\u590D\u5236":"\u8BF7\u957F\u6309\u590D\u5236",u||ds("\u957F\u6309\u94FE\u63A5\u9009\u4E2D\u540E\u590D\u5236"),setTimeout(()=>o.textContent="\u590D\u5236",u?1600:2600)}),s.append(a,o);let c=document.createElement("div");c.className="wc-actions";let l=document.createElement("a");if(l.className="wc-link",l.href=F.link,l.target="_blank",l.rel="noopener noreferrer",l.textContent="\u6253\u5F00",c.appendChild(l),navigator.share){let u=document.createElement("button");u.type="button",u.className="wc-link",u.textContent="\u53D1\u9001",u.addEventListener("click",()=>{navigator.share({title:"\u4E00\u76D2\u613F\u671B\u7CD6\u679C",text:"\u6211\u7ED9\u4F60\u505A\u4E86\u4E00\u76D2\u7EB8\u7CD6\u679C\uFF0C\u6BCF\u4E00\u9897\u91CC\u90FD\u5377\u7740\u4E00\u4E2A\u613F\u671B\u3002\u6495\u5F00\u770B\u770B\u5427\u3002",url:a.value}).catch(()=>{})}),c.appendChild(u)}if(F.linkShort){let u=document.createElement("button");u.type="button",u.className="wc-link",u.textContent="\u67E5\u770B\u5B8C\u6574\u94FE\u63A5",u.addEventListener("click",()=>{let d=a.value===F.link;a.value=d?F.fullLink:F.link,l.href=a.value,u.textContent=d?"\u7528\u77ED\u94FE\u63A5":"\u67E5\u770B\u5B8C\u6574\u94FE\u63A5",a.focus()}),c.appendChild(u)}if(F.linkStamp!==JSON.stringify(Uc())||!F.linkShort){let u=document.createElement("button");u.type="button",u.className="wc-link",u.textContent="\u91CD\u65B0\u751F\u6210",u.addEventListener("click",qd),c.appendChild(u)}r.append(s,c);let h=document.createElement("p");h.className="wc-share-note",F.photoOmitted?h.textContent="\u77ED\u94FE\u63A5\u670D\u52A1\u6CA1\u54CD\u5E94\uFF0C\u8FD9\u6B21\u5148\u628A\u76D2\u76D6\u7167\u7247\u53BB\u6389\u4E86\uFF0C\u6362\u6210\u4E00\u6761\u5728\u56FD\u5185\u4E5F\u80FD\u76F4\u63A5\u6253\u5F00\u7684\u94FE\u63A5\uFF1B\u7F51\u7EDC\u597D\u7684\u65F6\u5019\u70B9\u201C\u91CD\u65B0\u751F\u6210\u201D\u5C31\u80FD\u5E26\u4E0A\u7167\u7247\u3002":F.papersSwapped?h.textContent="\u81EA\u5B9A\u4E49\u7CD6\u7EB8\u592A\u5927\uFF0C\u8FD9\u6761\u94FE\u63A5\u91CC\u5148\u7528\u666E\u901A\u7CD6\u7EB8\u4EE3\u66FF\uFF0C\u613F\u671B\u548C\u7CD6\u679C\u90FD\u8FD8\u5728\u3002":F.linkShort?h.textContent="\u5DF2\u7ECF\u6362\u6210\u77ED\u94FE\u63A5\uFF0C\u5FAE\u4FE1\u91CC\u53EF\u4EE5\u76F4\u63A5\u7C98\u8D34\uFF1B\u6253\u5F00\u540E\u4F1A\u8DF3\u56DE\u8FD9\u76D2\u7CD6\u679C\u3002":/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)?h.textContent="\u672C\u5730\u9884\u89C8\u7684\u94FE\u63A5\u53EA\u80FD\u5728\u8FD9\u53F0\u7535\u8111\u6253\u5F00\uFF1B\u53D1\u5E03\u5230 GitHub Pages \u540E\u624D\u80FD\u6362\u6210\u77ED\u94FE\u63A5\u5206\u4EAB\u3002":F.fullLink&&F.fullLink.length>7800?h.textContent="\u94FE\u63A5\u8FD8\u662F\u592A\u957F\uFF0C\u5FAE\u4FE1\u91CC\u53EF\u80FD\u6253\u4E0D\u5F00\uFF1B\u628A\u76D2\u76D6\u7167\u7247\u5220\u6389\u6216\u6362\u5C0F\u4E00\u70B9\uFF0C\u518D\u70B9\u201C\u91CD\u65B0\u751F\u6210\u201D\u3002":h.textContent=F.design.photo?"\u77ED\u94FE\u63A5\u670D\u52A1\u6682\u65F6\u6CA1\u54CD\u5E94\uFF0C\u8FD9\u662F\u5B8C\u6574\u94FE\u63A5\uFF1B\u76D6\u5B50\u4E0A\u7684\u7167\u7247\u5DF2\u7ECF\u538B\u5C0F\uFF0C\u7A0D\u540E\u70B9\u201C\u91CD\u65B0\u751F\u6210\u201D\u518D\u8BD5\u4E00\u6B21\u3002":"\u77ED\u94FE\u63A5\u670D\u52A1\u6682\u65F6\u6CA1\u54CD\u5E94\uFF0C\u8FD9\u662F\u5B8C\u6574\u94FE\u63A5\uFF0C\u6BD4\u8F83\u957F\uFF1B\u7A0D\u540E\u70B9\u201C\u91CD\u65B0\u751F\u6210\u201D\u518D\u8BD5\u4E00\u6B21\u3002",r.appendChild(h),i.appendChild(r)}else{let r=document.createElement("button");r.type="button",r.className="wc-button wc-make",r.textContent="\u751F\u6210\u5206\u4EAB\u94FE\u63A5",r.addEventListener("click",qd),i.appendChild(r)}else{let r=document.createElement("button");r.type="button",r.className="wc-button wc-make",r.disabled=!0,r.textContent=F.candies.length>1?`\u5B8C\u6210\u7B2C ${e+1} \u9897\u7CD6\u679C\u540E\u5C31\u80FD\u751F\u6210\u94FE\u63A5`:"\u5B8C\u6210\u7CD6\u679C\u540E\u5C31\u80FD\u751F\u6210\u94FE\u63A5",i.appendChild(r)}}function Je(){Mt.setState(eo())}function eo(){return{mode:F.mode,step:nt().step,progress:F.progress,candy:nt(),design:F.design,activeIndex:F.active,doneCandies:F.candies.filter(i=>i.step==="done")}}function kt(){let i=nt();F.draftWish&&i.step==="write"&&!i.wish&&(i.wish=F.draftWish),_r(),Lg(),Fc(),ip(),wi(),Bc(),Nn(),yr(),Je()}function zc(){he("#candyList").hidden=!0,he("#makingSection").hidden=!0,he("#boxSection").hidden=!0,he("#bowSection").hidden=!0,he("#shareBar").hidden=!0,he("#viewerSection").hidden=!1;let i=F.design;he(".wc-head h1").textContent="\u4E00\u76D2\u613F\u671B\u7CD6\u679C",he(".wc-head p").textContent="\u6709\u4EBA\u4EB2\u624B\u505A\u4E86\u4E00\u76D2\u7EB8\u7CD6\u679C\uFF0C\u6BCF\u4E00\u9897\u91CC\u90FD\u5377\u7740\u4E00\u4E2A\u613F\u671B\u3002\u6253\u5F00\u76D2\u76D6\uFF0C\u518D\u4E00\u9897\u9897\u6495\u5F00\u5427\u3002",he("#viewerText").textContent=i.to?`\u8FD9\u662F\u7ED9 ${i.to} \u7684\u3002`:"\u8FD9\u662F\u7ED9\u4F60\u7684\u3002",he("#viewerNames").textContent=i.from?`\u6765\u81EA ${i.from}`:"";let e=he("#viewerOpen");e.textContent=F.mode==="lid"?"\u6253\u5F00\u76D2\u76D6":"\u76D6\u4E0A\u76D2\u76D6",e.onclick=()=>{F.mode==="lid"?us():Ka()},he("#viewerMake").onclick=t=>{t.preventDefault(),location.href=location.pathname},ip(),wi(),Je()}function op(i,e,t,n=.84){return new Promise((r,s)=>{if(!i||!i.type.startsWith("image/")||i.size>40*1024*1024){s(new Error("\u8FD9\u4E2A\u6587\u4EF6\u7528\u4E0D\u4E86\uFF0C\u8BD5\u8BD5 JPG \u6216 PNG \u56FE\u7247\u3002"));return}let a=URL.createObjectURL(i),o=new Image;o.onload=()=>{try{let c=Math.min(e/o.width,t/o.height),l=Math.max(1,Math.round(o.width*c)),h=Math.max(1,Math.round(o.height*c)),u=document.createElement("canvas");u.width=l,u.height=h;let d=u.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,l,h),d.drawImage(o,0,0,l,h),r(u.toDataURL("image/jpeg",n))}catch(c){s(c)}finally{URL.revokeObjectURL(a)}},o.onerror=()=>{URL.revokeObjectURL(a),s(new Error("\u8FD9\u5F20\u56FE\u7247\u8BFB\u4E0D\u51FA\u6765\u3002"))},o.src=a})}async function Ng(i){try{let e=await op(i,640,480,.86),t=Nc(e);F.ownPapers.some(r=>r.key===t)||(F.ownPapers.push({key:t,data:e}),await Mt.registerPaper(t,e));let n=nt();n.paper=t,(n.step==="write"||n.step==="slip")&&(n.step="paper"),Mt.setState(eo()),kt(),Ne.rustle()}catch(e){ds(e.message||"\u8FD9\u5F20\u56FE\u7247\u7528\u4E0D\u4E86\u3002")}}var Og="0316",Yd="wc-gate-v1";function Fg(){let i=he("#gate");if(!i)return Promise.resolve();let e=!1;try{e=sessionStorage.getItem(Yd)==="ok"}catch{}if(e)return document.documentElement.classList.add("wc-unlocked"),i.remove(),Promise.resolve();let t=he("#gateForm"),n=he("#gateCode"),r=he("#gateError");return vr.setAttribute("inert",""),n.addEventListener("input",()=>{n.value=n.value.replace(/\D/g,"").slice(0,4),r.textContent=""}),setTimeout(()=>{try{n.focus({preventScroll:!0})}catch{}},80),new Promise(s=>{t.addEventListener("submit",a=>{a.preventDefault();let o=n.value.replace(/\D/g,"");if(o!==Og){r.textContent=o?"\u6697\u53F7\u4E0D\u5BF9\uFF0C\u518D\u8BD5\u4E00\u6B21\u3002":"\u8BF7\u8F93\u5165\u56DB\u4F4D\u6570\u5B57\u3002",i.classList.remove("wc-shake"),i.offsetWidth,i.classList.add("wc-shake"),setTimeout(()=>i.classList.remove("wc-shake"),420),n.select();return}try{sessionStorage.setItem(Yd,"ok")}catch{}document.documentElement.classList.add("wc-unlocked"),vr.removeAttribute("inert"),i.setAttribute("data-out","1"),i.setAttribute("aria-hidden","true"),setTimeout(()=>i.remove(),420),s()})})}async function Bg(){if(window.__wcGate?await window.__wcGate:await Fg(),await Sg())for(let e of F.ownPapers)await Mt.registerPaper(e.key,e.data);wg(),he("#photoInput").addEventListener("change",async e=>{var n;let t=(n=e.target.files)==null?void 0:n[0];if(e.target.value="",!!t)try{F.design.photo=await op(t,640,640,.84),Mt.setDesign(F.design),Je(),Bc(),_r(),Nn(),yr()}catch(r){ds(r.message||"\u8FD9\u5F20\u56FE\u7247\u7528\u4E0D\u4E86\u3002")}}),he("#paperInput").addEventListener("change",async e=>{var n;let t=(n=e.target.files)==null?void 0:n[0];e.target.value="",t&&await Ng(t)}),he("#soundBtn").addEventListener("click",()=>{Ne.setEnabled(!Ne.enabled),Jd()}),Jd(),he("#foldBtn").addEventListener("click",()=>{let e=vr.dataset.collapsed==="1";e?delete vr.dataset.collapsed:vr.dataset.collapsed="1",he("#foldBtn").setAttribute("aria-expanded",e?"true":"false"),he("#foldBtn").setAttribute("aria-label",e?"\u6536\u8D77\u83DC\u5355":"\u5C55\u5F00\u83DC\u5355")}),he("#addAnother").addEventListener("click",Zd),he("#addAnotherTop").addEventListener("click",Zd),he("#toInput").addEventListener("input",e=>{F.design.to=Ar(e.target.value,Wt.to),e.target.value=F.design.to,Mt.setDesign(F.design),Nn(),yr()}),he("#fromInput").addEventListener("input",e=>{F.design.from=Ar(e.target.value,Wt.from),e.target.value=F.design.from,Mt.setDesign(F.design),Nn(),yr()}),he("#finishForMe").addEventListener("click",zg),he("#tearBtn").addEventListener("click",Xd),he("#rewrapBtn").addEventListener("click",Cg),he("#readClose").addEventListener("click",Pc),he("#readOverlay").addEventListener("click",e=>{e.target===he("#readOverlay")&&Pc()}),he("#readCandy").addEventListener("pointerdown",e=>{yn={x:e.clientX,y:e.clientY,moved:0}}),window.addEventListener("pointermove",e=>{yn&&(yn.moved+=Math.hypot(e.clientX-yn.x,e.clientY-yn.y),yn.x=e.clientX,yn.y=e.clientY,yn.moved>48&&(yn=null,Xd()))}),window.addEventListener("pointerup",()=>{yn=null}),window.addEventListener("keydown",e=>{e.key==="Escape"&&!he("#readOverlay").hidden&&Pc()}),he("#toInput").value=F.design.to,he("#fromInput").value=F.design.from,F.viewer?(zc(),document.title="\u4E00\u76D2\u613F\u671B\u7CD6\u679C"):(rp(),sp(),ap(),kt())}function Zd(){if(F.candies.length>=oo){ds("\u76D2\u5B50\u6EE1\u4E86\uFF1A\u6700\u591A 12 \u9897\u7CD6\u679C\u3002");return}let i=Rr(F.candies.length);i.uid=`c${Date.now().toString(36)}${F.candies.length}`,F.candies.push(i),F.active=F.candies.length-1,F.mode="craft",F.progress=0,Je(),kt(),setTimeout(()=>{var e;window.matchMedia("(min-width: 861px)").matches&&((e=tt.write)==null||e.ta.focus())},40)}async function zg(){let i=nt(),e=qe(i.step);if(e<0||e>=ht.length-1)return;let t=he("#finishForMe");t.disabled=!0;let n=ht.length-1;for(;e<n;){let r=ht[e];if(i.step=r.key,F.progress=0,F.mode="craft",Je(),kt(),r.hand)for(let s=1;s<=8;s++)F.progress=s/8,Je(),s===2&&(r.key==="glue"?Ne.glue():r.key==="cut"?Ne.snip():r.key==="crimp"?Ne.crimp():Ne.rustle()),await new Promise(a=>setTimeout(a,90));else await new Promise(s=>setTimeout(s,420));e+=1}i.step="box",F.progress=0,F.mode="craft",Je(),kt(),t.disabled=!1}function Jd(){let i=he("#soundBtn");i.setAttribute("aria-pressed",Ne.enabled?"true":"false"),i.setAttribute("aria-label",Ne.enabled?"\u58F0\u97F3\u5F00":"\u58F0\u97F3\u5173"),i.title=Ne.enabled?"\u58F0\u97F3\u5F00":"\u58F0\u97F3\u5173",i.querySelector(".wc-sound-wave").style.display=Ne.enabled?"":"none",i.querySelector(".wc-sound-off").style.display=Ne.enabled?"none":""}window.__wcBooted=!0;Bg();})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
