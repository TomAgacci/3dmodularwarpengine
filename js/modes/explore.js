import {CONFIG} from '../config.js';
export class ExploreMode{
  constructor(){this.name='explore'}
  enter(player){player.x=0;player.z=8;player.speed=0}
  update(player,input,dt){
    const forward=input.axis('KeyS','KeyW'),side=input.axis('KeyA','KeyD');
    const speed=input.keys.ShiftLeft?CONFIG.sprintSpeed:CONFIG.walkSpeed;
    const mag=Math.hypot(forward,side)||1;
    // Dynamic rail: mouse angle IS the movement track heading.
    const fx=-Math.sin(input.trackYaw),fz=-Math.cos(input.trackYaw);
    const rx=Math.cos(input.trackYaw),rz=-Math.sin(input.trackYaw);
    player.x+=(fx*forward/mag+rx*side/mag)*speed*dt;
    player.z+=(fz*forward/mag+rz*side/mag)*speed*dt;
    player.speed=Math.hypot(forward,side)*speed;
  }
}
