const CityBG=(()=>{const W=960,H=540,U=4,TW=450;let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const sh=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x|0,y|0,w|0,h|0)};
const back=mk(W/U,1400/U,c=>{const h=1400/U;for(let y=0;y<h;y++){const q=Math.floor(y/h*14)/14,a=[40,120,190],b=[140,203,238],d=[214,241,250],col=q<.55?a.map((v,i)=>v+(b[i]-v)*(q/.55)):b.map((v,i)=>v+(d[i]-v)*((q-.55)/.45));sh(c,0,y,W/U,1,'rgb('+col.map(Math.round)+')')}});
const ceil=mk(TW,80,c=>{sh(c,0,0,TW,6,'#2a1a10');let x=0;while(x<TW){const w=8+r()*14|0,h=12+r()*40|0;for(const o of[0,-TW]){const X=x+o;for(let i=0;i<h;i++){const hw=Math.max(1,Math.round(w/2*(1-i/h)));sh(c,X-hw+w/2,i+4,hw*2,1,'#8a5a34');sh(c,X-hw+w/2,i+4,2,1,'#c98a55');sh(c,X+hw-2+w/2,i+4,2,1,'#5a331c')}}x+=w+(r()*6|0)}});
const wall=(a,b,wa,wb,col,hi,lo,deco)=>mk(TW,H/U,c=>{let x=0;const hh=H/U;while(x<TW){const w=wa+r()*(wb-wa)|0,h=a+r()*(b-a)|0,tr=deco&&r()<.5,cs=deco&&h<55&&r()<.25,ck=[r(),r(),r()];for(const o of[0,-TW]){const X=x+o,Y=hh-h;sh(c,X,Y,w,h,col);sh(c,X,Y,2,h,lo);sh(c,X+w-2,Y,2,h,hi);for(let j=0;j<3;j++)sh(c,X+3+ck[j]*(w-9),Y+8+(j*h/4|0),3,1,lo);
 if(deco){sh(c,X-1,Y,w+2,3,'#4f9a3b');sh(c,X-1,Y,w+2,1,'#8dc63f');for(let q=0;q<w;q+=3)if((q*7+h)%4<2)sh(c,X+q,Y+3,1,2+q%3,'#3f8a35')}
 if(tr){const q=X+w/2|0,R=5+(w>22?2:0);sh(c,q,Y-R*1.2,2,R*1.2,'#6b4426');for(let i=-R;i<=R;i++){const hw=Math.round(Math.sqrt(R*R-i*i)*1.2);sh(c,q-hw,Y-R*2.4+i+R,hw*2+1,1,i<-R/3?'#5fb04a':'#3f8a35')}}
 if(cs){const q=X+w/2-18|0;sh(c,q,Y-50,36,50,'#a89a78');sh(c,q,Y-50,36,2,'#d8caa4');for(let i=0;i<9;i++)sh(c,q+i*4,Y-54,3,4,'#a89a78');[4,16,26].forEach(d=>sh(c,q+d,Y-40,4,7,'#4a3a2a'));sh(c,q+12,Y-16,12,16,'#5a4630');sh(c,q+14,Y-14,8,14,'#2a1c10');sh(c,q+36,Y-70,14,70,'#b3a47c');sh(c,q+34,Y-78,18,8,'#c0602a');sh(c,q+38,Y-82,10,4,'#d9733a');sh(c,q+40,Y-60,4,8,'#4a3a2a')}}x+=w+(r()*4|0)}});
const far=wall(40,100,14,30,'#6f95b3','#9cc0d8','#5a82a3',false),mid=wall(30,92,16,36,'#6b7b6a','#9aa896','#4f5b4e',true);
const near=mk(TW,H/U,c=>{const hh=H/U;let x=0;while(x<TW){const q=5+r()*9|0;for(const o of[0,-TW])for(let i=-q;i<=q;i++){const hw=Math.round(Math.sqrt(q*q-i*i)*1.3);sh(c,x+o-hw,hh-q*1.5+i,hw*2+1,1,i<-q/3?'#3f8a35':'#2f6a2a')}x+=q*2+(r()*8|0)}});
return{draw(g,cx,cy,t,gy,alt){g.imageSmoothingEnabled=false;g.drawImage(back,0,-(1400-H)*alt,W,1400);
 for(let i=0;i<6;i++){const x=((i*260+t*.12*(1+i%2)-cx*.02)%(W+240)+W+240)%(W+240)-120,y=40+i*38;g.fillStyle='rgba(255,255,255,.92)';g.fillRect(x,y,96,16);g.fillRect(x+16,y-12,56,12);g.fillRect(x+8,y+16,80,8);g.fillStyle='#d3ecf7';g.fillRect(x+8,y+16,80,4)}
 const by=gy+90-cy-H,L=(c,p)=>{const x=-((cx*p)%1800);g.drawImage(c,x,by,1800,H);g.drawImage(c,x+1800,by,1800,H)};
 if(by>-H){L(far,.04);L(mid,.1);L(near,.28)}
 const x=-((cx*.1)%1800);g.drawImage(ceil,x,0,1800,320);g.drawImage(ceil,x+1800,0,1800,320);
 for(let i=0;i<22;i++){const ex=(i*173+t*.25*(1+i%3))%W,ey=H-((i*97+t*(.3+i%4*.15))%H);g.globalAlpha=.4+.4*Math.sin(t/12+i);g.fillStyle=i%3?'#ffe27a':'#9be36a';g.fillRect(Math.round(ex/4)*4,Math.round(ey/4)*4,4,4)}g.globalAlpha=1;
 const v=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);v.addColorStop(0,'rgba(20,10,5,0)');v.addColorStop(1,'rgba(20,10,5,.4)');g.fillStyle=v;g.fillRect(0,0,W,H)}}})();

function ico(g,n,x,y,c,t){g.save();g.translate(x,y);g.strokeStyle=c;g.fillStyle=c;g.lineWidth=3;g.lineJoin='round';g.lineCap='round';g.shadowColor=c;g.shadowBlur=14;const s=Math.sin,P=()=>g.beginPath();
 const L=(...a)=>{P();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke()},C=(cx,cy,r,f)=>{P();g.arc(cx,cy,r,0,7);f?g.fill():g.stroke()},R=(a,b,w,h)=>g.strokeRect(a,b,w,h);
 switch(n){
 case'pin':for(let k=0;k<2;k++){const r=((t/2+k*30)%60)/2;g.globalAlpha=1-r/30;P();g.ellipse(0,24,r,r*.35,0,0,7);g.stroke()}g.globalAlpha=1;L(-11,2,0,24,11,2);C(0,-6,13);C(0,-6,4,1);break;
 case'dance':L(0,-32,0,-24);C(0,-10,14);L(-14,-10,14,-10);P();g.ellipse(0,-10,6,14,0,0,7);g.stroke();for(let i=0;i<5;i++){const h=6+Math.abs(s(t/6+i*1.3))*16;g.fillRect(-20+i*10,28-h,6,h)}break;
 case'book':L(0,-14,-26,-8,-26,16,0,22,26,16,26,-8,0,-14);L(0,-14,0,22);{const f=s(t/12)*22;L(0,-14,f,-10,f,18,0,22)}L(-20,0,-8,3);L(-20,8,-8,11);break;
 case'ball':{const b=-6-Math.abs(s(t/12))*14;C(0,b,16);L(-16,b,16,b);P();g.arc(-14,b,16,-.9,.9);g.stroke();P();g.arc(14,b,16,Math.PI-.9,Math.PI+.9);g.stroke();g.globalAlpha=.35;P();g.ellipse(0,26,14+b*.3,4,0,0,7);g.fill();g.globalAlpha=1}break;
 case'pencil':L(-20,20,-16,10,10,-16,18,-8,-8,18,-20,20);L(-16,10,-8,18);L(10,-16,18,-8);g.globalAlpha=.5+.5*s(t/8);C(22,-20,3,1);g.globalAlpha=1;break;
 case'note':R(-16,-22,32,44);for(let i=0;i<4;i++)C(-16,-14+i*11,2,1);L(-8,-10,10,-10);L(-8,0,10,0);L(-8,10,4,10);break;
 case'bulb':C(0,-6,14);L(-6,10,6,10);L(-5,16,5,16);for(let i=0;i<5;i++){const a=-Math.PI+i*Math.PI/4,r2=26+s(t/8)*3;L(Math.cos(a)*20,-6+Math.sin(a)*20,Math.cos(a)*r2,-6+Math.sin(a)*r2)}break;
 case'cap':L(0,-18,28,-6,0,6,-28,-6,0,-18);L(-16,0,-16,12,0,18,16,12,16,0);{const w=s(t/15)*3;L(28,-6,28+w,10);C(28+w,12,3,1)}break;
 case'code':g.font='800 26px Orbitron';g.textAlign='center';g.fillText('</>',0,9);if(t%60<35)g.fillRect(-20,16,40,3);break;
 case'chip':R(-14,-14,28,28);g.globalAlpha=.4+.6*Math.abs(s(t/10));R(-7,-7,14,14);g.globalAlpha=1;for(let i=0;i<3;i++){L(-8+i*8,-14,-8+i*8,-22);L(-8+i*8,14,-8+i*8,22);L(-14,-8+i*8,-22,-8+i*8);L(14,-8+i*8,22,-8+i*8)}break;
 case'net':{const p=[[0,-18],[-20,14],[20,14]];L(0,-18,-20,14,20,14,0,-18);p.forEach(q=>C(q[0],q[1],5,1));const k=(t/30)%3|0,f=(t/30)%1,a=p[k],b=p[(k+1)%3];g.fillStyle='#fff';C(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3.5,1)}break;
 case'grid':R(-22,-20,44,40);L(-22,-7,22,-7);L(-22,6,22,6);L(-7,-20,-7,20);L(7,-20,7,20);{const k=(t/20)|0,cc=k%3,r=((k/3)|0)%3;g.globalAlpha=.6;g.fillRect(-22+cc*14.7+1,-20+r*13.3+1,13,12);g.globalAlpha=1}break;
 case'brush':P();g.ellipse(0,0,26,19,0,0,7);g.stroke();[['#ff8a2a',-12,-6],['#3be8d9',0,-10],['#ffd166',12,-6],['#5cf2a0',14,6]].forEach(a=>{g.fillStyle=a[0];C(a[1],a[2],4,1)});C(-8,8,5);break;
 case'laptop':R(-20,-18,40,26);L(-26,14,26,14);L(-22,8,22,8);L(-12,-10,-2,-10);if(t%40<28)L(-12,-3,8,-3);break;
 case'case':R(-24,-10,48,32);R(-8,-18,16,8);L(-24,4,24,4);g.fillRect(-3,1,6,6);break;
 case'game':P();g.moveTo(-18,-12);g.lineTo(18,-12);g.quadraticCurveTo(32,-12,28,10);g.lineTo(24,18);g.lineTo(14,10);g.lineTo(-14,10);g.lineTo(-24,18);g.lineTo(-28,10);g.quadraticCurveTo(-32,-12,-18,-12);g.stroke();L(-18,-4,-18,4);L(-22,0,-14,0);C(14,-4,3,1);C(20,2,3,1);break;
 case'mall':R(-18,-8,36,30);P();g.arc(0,-8,10,Math.PI,0);g.stroke();L(-10,2,-10,10);L(10,2,10,10);break;
 case'doc':L(-16,-22,6,-22,16,-12,16,22,-16,22,-16,-22);L(6,-22,6,-12,16,-12);L(-9,-2,9,-2);L(-9,6,9,6);L(-9,14,3,14);break;
 case'plus':g.rotate(t/50);L(-18,0,18,0);L(0,-18,0,18);break;
 case'mail':R(-24,-14,48,30);L(-24,-14,0,4,24,-14);break;
 case'link':R(-20,-20,40,40);g.font='800 24px Orbitron';g.textAlign='center';g.fillText('in',0,8);break;
 case'git':C(-12,-16,5);C(-12,18,5);C(14,-4,5);L(-12,-11,-12,13);P();g.moveTo(-12,8);g.quadraticCurveTo(-12,-4,9,-4);g.stroke();break;
 case'user':C(0,-10,9);P();g.arc(0,24,17,Math.PI,0);g.stroke();break;
 case'lock':R(-14,-4,28,22);P();g.arc(0,-4,9,Math.PI,0);g.stroke();C(0,7,3,1);break;
 case'chart':R(-18,4,8,14);R(-4,-6,8,24);R(10,-16,8,34);L(-22,22,22,22);break;
 case'os':R(-24,-18,48,30);L(-8,20,8,20);L(0,12,0,20);P();g.arc(0,4,8,-2.4,-.7);g.stroke();P();g.arc(0,4,15,-2.4,-.7);g.stroke();C(0,4,2,1);break;
 case'type':R(-26,-8,52,26);for(let i=0;i<5;i++)C(-18+i*9,-1,1.8,1);for(let i=0;i<4;i++)C(-14+i*9,6,1.8,1);L(-14,13,14,13);break;
 case'bolt':L(6,-22,-10,2,0,2,-6,22,12,-4,2,-4,6,-22);break;
 case'bell':P();g.arc(0,-4,14,Math.PI,0);g.lineTo(18,12);g.lineTo(-18,12);g.closePath();g.stroke();C(0,18,3,1);L(0,-22,0,-18);break;
 case'team':C(-16,-10,6);C(16,-10,6);C(0,-6,8);P();g.arc(0,22,14,Math.PI,0);g.stroke();P();g.arc(-22,18,8,Math.PI,0);g.stroke();P();g.arc(22,18,8,Math.PI,0);g.stroke();break;
 case'phone':R(-12,-22,24,44);L(-5,16,5,16);g.globalAlpha=.5+.5*s(t/6);L(-18,-10,-22,-14);L(18,-10,22,-14);g.globalAlpha=1;break;
 case'ig':R(-20,-20,40,40);C(0,0,10);C(12,-12,2,1);break;
 }g.restore()}
