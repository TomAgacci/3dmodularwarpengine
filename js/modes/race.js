import {CONFIG} from '../config.js';
export class RaceMode{
  constructor(){this.name='race'}
  enter(player){player.x=0;player.z=8;player.speed=0}
  update(player,input,dt){
    const throttle=input.axis('KeyS','KeyW'),steer=input.axis('KeyA','KeyD');
    const target=throttle*(input.keys.ShiftLeft?CONFIG.raceBoost:CONFIG.raceSpeed);
    player.speed+=(target-player.speed)*(1-Math.exp(-CONFIG.raceAcceleration*dt));
    // Mouse remains the primary rail direction; A/D adds steering trim.
    input.trackYaw=input.yaw+steer*CONFIG.steeringAssist*dt;
    player.x+=-Math.sin(input.trackYaw)*player.speed*dt;
    player.z+=-Math.cos(input.trackYaw)*player.speed*dt;
    if(player.z<-68){player.z=8;player.lap++}
  }
}
