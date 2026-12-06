import {Renderer} from './engine/renderer.js';
import {Input} from './engine/input.js';
import {World} from './engine/world.js';
import {T,RY,RX,perspective,mul} from './engine/math.js';
import {CONFIG} from './config.js';
import {ExploreMode} from './modes/explore.js';
import {RaceMode} from './modes/race.js';

const canvas=document.querySelector('#game');const renderer=new Renderer(canvas),input=new Input(canvas),world=new World(renderer);
const ui={start:document.querySelector('#start'),label:document.querySelector('#modeLabel'),help:document.querySelector('#help'),telemetry:document.querySelector('#telemetry'),camera:document.querySelector('#cameraBtn')};
const player={x:0,z:8,speed:0,lap:0};const modes={explore:new ExploreMode(),race:new RaceMode()};let mode=modes.explore,camera='chase',last=performance.now(),time=0,latch=false;
function setMode(name){mode=modes[name];mode.enter(player);ui.label.textContent=name==='explore'?'Explore Mode':'Block Race Mode';ui.help.textContent=name==='explore'?'WASD explore · Mouse turns dynamic rail · Shift sprint':'W/S throttle · Mouse turns rail · A/D trim · C camera · Shift boost'}
function toggleCamera(){camera=camera==='chase'?'cockpit':'chase';ui.camera.textContent='Camera: '+(camera==='chase'?'Chase':'Cockpit')}
ui.start.onclick=()=>canvas.requestPointerLock();document.addEventListener('pointerlockchange',()=>ui.start.style.display=document.pointerLockElement===canvas?'none':'block');document.querySelector('#exploreBtn').onclick=()=>setMode('explore');document.querySelector('#raceBtn').onclick=()=>setMode('race');ui.camera.onclick=toggleCamera;
function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;time+=dt;input.update();if(input.keys.KeyM&&!latch){setMode(mode.name==='explore'?'race':'explore');latch=true}if(!input.keys.KeyM)latch=false;if(input.keys.KeyC){toggleCamera();input.keys.KeyC=0}mode.update(player,input,dt);renderer.begin();const P=perspective(CONFIG.fov,canvas.width/canvas.height,.1,220);let V;if(mode.name==='race'&&camera==='chase')V=mul(T(0,-3,-7),mul(RX(-.22-input.pitch*.15),mul(RY(-input.yaw),T(-player.x,0,-player.z))));else V=mul(RX(-input.pitch),mul(RY(-input.yaw),T(-player.x,-CONFIG.cameraHeight,-player.z)));const VP=mul(P,V);mode.name==='explore'?world.drawExplore(VP,time):world.drawRace(VP,time);ui.telemetry.textContent=`Speed ${Math.abs(player.speed).toFixed(1)} · Lap ${player.lap} · ${mode.name} · ${camera}`;requestAnimationFrame(frame)}setMode('explore');requestAnimationFrame(frame);
