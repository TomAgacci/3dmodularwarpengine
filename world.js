import {T,RY,S,mul} from './math.js';
export class World{
 constructor(r){this.r=r;this.ground=r.box(120,.2,120,[.27,.42,.18]);this.body=r.box(2.6,1.2,1,[.25,.42,.18]);this.head=r.box(1,.7,.7,[.32,.5,.22]);this.leg=r.box(.35,1.5,.35,[.2,.34,.14]);this.tail=r.box(2.5,.38,.42,[.24,.39,.17]);this.rock=r.box(1.4,.9,1.1,[.32,.3,.26]);this.block=r.box(1,1,1,[.9,.45,.12]);this.track=r.box(3,.15,4,[.18,.2,.24]);this.dinos=[[-7,-10,0],[7,-19,1.8],[-15,-31,.5],[15,-39,3]];this.rocks=[[-4,-6],[8,-11],[-12,-17],[3,-24],[18,-28],[-20,-40]]}
 dino(x,z,a,VP,t){const B=mul(T(x,1.55+Math.sin(t*2+x)*.1,z),RY(a+Math.sin(t*.25+x)*.3));this.r.draw(this.body,B,VP);this.r.draw(this.head,mul(B,T(1.35,.8,0)),VP);this.r.draw(this.tail,mul(B,T(-2.35,.1,0)),VP);for(const q of [[-.7,-1.18,-.3],[.6,-1.18,-.3],[-.7,-1.18,.3],[.6,-1.18,.3]])this.r.draw(this.leg,mul(B,T(...q)),VP)}
 drawExplore(VP,t){this.r.draw(this.ground,T(0,-.15,-25),VP);for(const q of this.rocks)this.r.draw(this.rock,T(q[0],.4,q[1]),VP);for(const d of this.dinos)this.dino(...d,VP,t)}
 drawRace(VP,t){this.r.draw(this.ground,T(0,-.16,-25),VP);for(let z=8;z>-70;z-=4)this.r.draw(this.track,T(0,-.03,z),VP);for(let i=0;i<22;i++){const z=4-i*3.2,x=Math.sin(i*.72)*1.05;this.r.draw(this.block,mul(T(x,.5,z),S(.72,.72,.72)),VP)}}
}
