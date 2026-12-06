import {clamp} from './math.js';
import {CONFIG} from '../config.js';
export class Input{
 constructor(canvas){this.keys={};this.yaw=0;this.pitch=0;this.trackYaw=0;this.ignore=0;onkeydown=e=>this.keys[e.code]=1;onkeyup=e=>this.keys[e.code]=0;document.addEventListener('mousemove',e=>{if(document.pointerLockElement!==canvas||this.ignore)return;const mx=clamp(e.movementX||0,-80,80),my=clamp(e.movementY||0,-80,80);this.yaw-=mx*CONFIG.mouseSensitivity;this.trackYaw=this.yaw;this.pitch=clamp(this.pitch-my*CONFIG.mouseSensitivity,-1.15,1.15)});document.addEventListener('pointerlockchange',()=>this.ignore=2)}
 update(){if(this.ignore)this.ignore--}
 axis(a,b){return(this.keys[b]?1:0)-(this.keys[a]?1:0)}
}
