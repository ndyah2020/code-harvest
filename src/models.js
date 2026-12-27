/* ===== Code Harvest: voxel models =====
   Every model is a small grid of colored cubes (voxels).
   x points East (the robot's front), y points up, z points South.
   A model is built once, turned into one mesh, and reused for every plot. */
window.CH_MODELS=(function(){
  const PI=Math.PI,TAU=PI*2;
  function hash(a,b,c){let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967295}
  function Vox(){
    const m=new Map();
    const o={
      map:m,
      set(x,y,z,c){x=Math.round(x);y=Math.round(y);z=Math.round(z);if(c==null)m.delete(x+','+y+','+z);else m.set(x+','+y+','+z,c);return o},
      has(x,y,z){return m.has(Math.round(x)+','+Math.round(y)+','+Math.round(z))},
      box(x0,y0,z0,x1,y1,z1,c){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)o.set(x,y,z,typeof c==='function'?c(x,y,z):c);return o},
      ell(cx,cy,cz,rx,ry,rz,c){
        for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++)for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let z=Math.floor(cz-rz);z<=Math.ceil(cz+rz);z++){
          const d=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(d<=1)o.set(x,y,z,typeof c==='function'?c(x,y,z,d):c)}
        return o},
      disc(cx,y,cz,r,c){for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let z=Math.floor(cz-r);z<=Math.ceil(cz+r);z++)if((x-cx)**2+(z-cz)**2<=r*r)o.set(x,y,z,typeof c==='function'?c(x,z):c);return o},
      line(x0,y0,z0,x1,y1,z1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0),1);for(let i=0;i<=n;i++){const k=i/n;o.set(x0+(x1-x0)*k,y0+(y1-y0)*k,z0+(z1-z0)*k,c)}return o},
    };
    return o;
  }
  /* colors: earth brown and rice gold stay the main tones */
  const C={
    track:0x2e2219,trackL:0x4a3a2c,hub:0x8a7458,body:0xd2a024,bodyL:0xeec04a,bodyD:0x9c6f16,bodyDD:0x6e4c10,
    face:0x24160b,grill:0x5a3e1e,ant:0x3a2a1d,arm:0x4a3a2c,claw:0xd8cbb4,clawD:0x9a8c76,bolt:0x5a3e10,
    wiz:0x4a4a8a,wizL:0x6060a8,wizD:0x33335e,pir:0x24160b,pirL:0x3a2a1d,bone:0xf2e3c0,ruby:0xc8452c,wood:0x8a5a2c,woodL:0xa8743a,woodD:0x5e3a1a,sail:0xf2e3c0,sailD:0xd8c8a0,roof:0xa8452c,roofD:0x7e3220,
    gold:0xf4d64e,goldL:0xfff0a0,goldD:0xc9a020,goldDD:0x96760e,
    leaf:0x3c9a3a,leafL:0x64be4e,leafD:0x2a7a2e,vein:0x9ad070,stem:0x3c7d2c,stemD:0x2d6024,
    stalk:0x8aa844,stalkL:0xa8bf58,grainG:0xb8c454,grainY:0xd8c850,grainGold:0xecb83a,grainGoldD:0xc8962a,
    bush:0x2f7d32,bushL:0x48963e,chiliR:0xe0322b,chiliRD:0xa82018,chiliG:0x7cbf45,
    melon:0x3f8a34,melonD:0x1f5422,melonL:0x6aac48,vine:0x4c9a3c,
    pump:0xf08a24,pumpL:0xffa640,pumpD:0xc8600e,rot:0x6b5a3e,rotD:0x4a3c28,rotS:0x8a8060,
    petal:0xf2c23a,petalD:0xd89a1c,disc:0x5a3010,discL:0x7a4818,sunG:0x8cc850,
    lav:0x9a78e0,lavD:0x6a4fb8,lavL:0xbba0f0,
    spark:0xfff3c0,sparkD:0xf0c94a,
    chest:0xa8642a,chestD:0x7a4418,chestL:0xc8843a,pest:0x7cbf2a,pestL:0x9ad03a,pestH:0x5a8a1a,
    cop:0xc0743a,copL:0xe0945a,copD:0x8a4e22,copDD:0x5e3214,corn:0xf2c94a,cornD:0xd8a22a,husk:0x9ab858,tassel:0xe8d090,
    carrot:0xf0801c,carrotD:0xc85e10,carrotK:0x9a6a3a,carrotKD:0x6a4220,cact:0x3f8a34,cactD:0x2e6a28,cactL:0x5aa848,spine:0xe8e0b0,bloom:0xe07a9a,bloomD:0xf2c94a,
    grass:0x9ab04a,grassL:0xb8c860,grassD:0x6e8a34,rock:0x9a8c7a,rockD:0x6e6252,flowerA:0xf2e3c0,flowerB:0xe07a5a,
    straw:0xefd58a,strawL:0xf8e6a8,strawD:0xd2b062,band:0x8a2e1a,cap:0xb8452c,capD:0x7e3220,capL:0xd86040,
    top:0x2e2219,topL:0x46362a,goldB:0xd2a024,crown:0x5f7a2a,crownL:0x7e9a3a,fl1:0xf2c94a,fl2:0xe0735a,fl3:0xf6ead0,
  };
  const jit=(c,x,y,z,a)=>{const k=1+(hash(x+31,y+17,z+5)-0.5)*(a||0.1);const r=Math.min(255,((c>>16)&255)*k),g=Math.min(255,((c>>8)&255)*k),b=Math.min(255,(c&255)*k);return (r<<16)|(g<<8)|b};

  /* ---------- robot ---------- */
  function robot(gold){
    const hp=gold==='helper';if(hp)gold=false;
    const v=Vox(),B=hp?C.cop:gold?C.gold:C.body,BL=hp?C.copL:gold?C.goldL:C.bodyL,BD=hp?C.copD:gold?C.goldD:C.bodyD,BDD=hp?C.copDD:gold?C.goldDD:C.bodyDD;
    // tracks with treads
    for(const zs of [[-5,-4],[4,5]]){
      v.box(-5,0,zs[0],5,1,zs[1],(x,y)=>y===1&&(x&1)?C.trackL:C.track);
      v.set(-6,1,zs[0],C.track).set(-6,1,zs[1],C.track).set(6,1,zs[0],C.track).set(6,1,zs[1],C.track);
      for(const x of [-4,0,4]){v.set(x,1,zs[0]===-5?-6:6,C.hub)}
    }
    // chassis and body
    v.box(-5,2,-4,5,2,4,BDD);
    v.box(-4,3,-4,4,6,4,B);
    v.box(-4,6,-4,4,6,4,BL);
    v.box(-4,3,-4,4,3,4,BD);
    for(const z of [-4,4])for(const x of [-3,3])v.set(x,5,z,C.bolt);
    v.box(5,3,-2,5,5,2,(x,y,z)=>(y===4?C.grill:BD));        // front bumper with grill
    v.box(-5,4,-2,-5,5,2,(x,y,z)=>(z&1?C.grill:BD));         // back vents
    // head
    v.box(-3,7,-3,3,10,3,B);
    v.box(-3,10,-3,3,10,3,BL);
    v.box(-3,7,-3,3,7,3,BD);
    v.box(4,7,-2,4,9,2,C.face);                               // face screen
    v.set(4,7,0,C.grill);
    // eyes are a separate mesh at x=4 y=8 z=±1
    v.set(4,8,-1,null).set(4,8,1,null);
    // ears
    v.box(-1,8,-4,1,9,-4,BD).box(-1,8,4,1,9,4,BD);
    return v.map;
  }
  function eyes(){return Vox().set(4,8,-1,1).set(4,8,1,1).map}
  function bulb(){return Vox().set(0,13,0,1).map}
  function antenna(){return Vox().box(0,11,0,0,12,0,C.ant).map}
  function arm(){
    const v=Vox();
    v.box(0,0,0,3,0,0,C.arm).set(0,0,0,C.trackL);
    v.box(4,-1,-1,4,1,1,C.clawD).set(5,1,0,C.claw).set(5,-1,0,C.claw).set(6,1,0,C.claw).set(6,-1,0,C.claw);
    return v.map;
  }

  /* ---------- hats (y=0 sits on top of the head) ---------- */
  const HATS={
    Straw_Hat(){
      const v=Vox();
      v.disc(0,0,0,5.6,(x,z)=>(Math.hypot(x,z)>4.8?C.strawD:((x+z)&1?C.straw:C.strawL)));
      for(let y=1;y<=3;y++)v.disc(0,y,0,3.3,(x,z)=>y===1?C.band:((x+y+z)&1?C.straw:C.strawL));
      v.disc(0,4,0,2.3,C.strawL);
      return v.map;
    },
    Cap(){
      const v=Vox();
      for(let y=0;y<=2;y++)v.disc(0,y,0,3.8-y*0.5,(x,z)=>(z===0&&y>0?C.capD:C.cap));
      v.box(4,0,-3,6,0,3,C.capD);
      v.set(0,3,0,C.capL);
      return v.map;
    },
    Top_Hat(){
      const v=Vox();
      v.disc(0,0,0,5,C.top);
      for(let y=1;y<=7;y++)v.disc(0,y,0,3.2,(x,z)=>y<=2?C.goldB:((x+z)&1?C.top:C.topL));
      v.disc(0,7,0,3.2,C.topL);
      return v.map;
    },
    Crown(){
      const v=Vox();
      for(let y=0;y<=2;y++)for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const r=Math.hypot(x,z);if(r>=2.6&&r<=3.9)v.set(x,y,z,y===0?C.goldD:C.gold)}
      for(let i=0;i<6;i++){const a=i*TAU/6,x=Math.round(Math.cos(a)*3.4),z=Math.round(Math.sin(a)*3.4);v.set(x,3,z,C.gold).set(x,4,z,C.goldL)}
      for(let i=0;i<4;i++){const a=i*TAU/4+0.4;v.set(Math.round(Math.cos(a)*3.6),1,Math.round(Math.sin(a)*3.6),C.ruby)}
      return v.map;
    },
    Wizard_Hat(){
      const v=Vox();
      v.disc(0,0,0,5.4,(x,z)=>Math.hypot(x,z)>4.6?C.wizD:C.wiz);
      for(let y=1;y<=9;y++){const r=3.4-y*0.33,ox=y>6?(y-6)*0.7:0;v.disc(ox,y,0,Math.max(0.6,r),(x,z)=>(x+y+z)%5===0?C.gold:((x+z)&1?C.wiz:C.wizL))}
      v.set(3,10,0,C.goldL);
      return v.map;
    },
    Pirate_Hat(){
      const v=Vox();
      for(let x=-6;x<=6;x++)for(let z=-3;z<=3;z++){const e=Math.abs(x)/6;if(Math.abs(z)<=3-e*2){const h=Math.round(1+e*3);for(let y=0;y<=h;y++)v.set(x,y,z,y===h?C.pirL:C.pir)}}
      v.box(-3,1,-2,3,4,2,(x,y,z)=>y===4?C.pirL:C.pir);
      v.set(0,3,-3,C.bone).set(-1,2,-3,C.bone).set(1,2,-3,C.bone).set(0,2,-3,C.pir);
      return v.map;
    },
    Flower_Crown(){
      const v=Vox();
      for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const r=Math.hypot(x,z);if(r>=3.2&&r<=4.6)v.set(x,0,z,(x+z)&1?C.crown:C.crownL)}
      const fl=[C.fl1,C.fl2,C.fl3];
      for(let i=0;i<8;i++){const a=i*TAU/8,x=Math.round(Math.cos(a)*4),z=Math.round(Math.sin(a)*4),c=fl[i%3];
        v.set(x,1,z,0xf2c94a).set(x+1,1,z,c).set(x-1,1,z,c).set(x,1,z+1,c).set(x,1,z-1,c)}
      return v.map;
    },
  };

  /* ---------- crops ---------- */
  function leafRay(v,a,R,lift,cA,cB,w){
    for(let r=1;r<=R;r++){
      const x=Math.cos(a)*r,z=Math.sin(a)*r,y=1+lift*r-(r*r)/(R*2.4)*lift;
      v.set(x,y,z,r===R?cB:cA);
      if(w&&r>1&&r<R){const px=-Math.sin(a),pz=Math.cos(a);v.set(x+px,y,z+pz,cB);v.set(x-px,y,z-pz,cB)}
    }
  }
  function spinach(st){
    const v=Vox();
    if(st===0){v.set(0,0,0,C.stem).set(1,1,0,C.leafL).set(-1,1,0,C.leafL);return v.map}
    v.box(0,0,0,0,1,0,C.stem);
    const n=st===1?5:7,R=st===1?2:4;
    for(let i=0;i<n;i++){const a=i*TAU/n+0.3;leafRay(v,a,R,st===1?0.8:1,i%2?C.leaf:C.leafD,i%2?C.leafL:C.leaf,st===2)}
    if(st===2){v.box(0,2,0,0,3,0,C.leafL);v.set(1,3,0,C.leaf).set(-1,3,0,C.leaf).set(0,4,0,C.vein)}
    return v.map;
  }
  const RICE_POS=[[0,0],[2,1],[-2,1],[1,-2],[-1,-2],[3,-1],[-3,-1],[0,3],[2,3],[-2,3],[3,2],[-3,-3]];
  function rice(st){
    const v=Vox();
    const n=st===0?5:12,top=st===0?3:st===1?8:9;
    RICE_POS.slice(0,n).forEach(([x,z],i)=>{
      const h=top-(i%3);
      const stalkC=st===3?C.grainGoldD:st===2?C.stalkL:C.stalk;
      for(let y=0;y<h;y++)v.set(x,y,z,y<2?C.stalk:stalkC);
      if(st===0){v.set(x,h,z,C.leafL);return}
      if(st===1){v.set(x,h,z,C.stalkL);v.set(x+(i%2?1:-1),h-2,z,C.leafL);return}
      // heads of grain
      const dx=st===3?(i%2?1:-1):0,dz=st===3?((i>>1)%2?1:-1):0;
      for(let k=0;k<3;k++){
        const droop=st===3?(k>0?1:0):0;
        v.set(x+dx*droop,h+k-(st===3?k>1?1:0:0),z+dz*droop*(k>1?1:0),st===3?(k&1?C.grainGold:C.grainGoldD):(k&1?C.grainY:C.grainG));
      }
    });
    return v.map;
  }
  function bushBlob(v,cy,r,seed){
    v.ell(0,cy,0,r,r*0.85,r,(x,y,z,d)=>{if(d>0.7&&hash(x+seed,y,z)<0.25)return undefined;return jit(hash(x,y+seed,z)<0.4?C.bushL:C.bush,x,y,z,0.12)});
  }
  function chili(st){
    const v=Vox();
    if(st===0){v.box(0,0,0,0,1,0,C.stem).set(1,2,0,C.leafL).set(-1,2,0,C.leaf);return v.map}
    v.box(0,0,0,0,2,0,C.stemD);
    const r=st===1?2.2:3.2;bushBlob(v,r+1.2,r,3);
    if(st>=2){
      const col=st===3?C.chiliR:C.chiliG,colD=st===3?C.chiliRD:C.chiliG;
      [[4,3,0],[-4,3,1],[1,3,4],[0,4,-4],[3,5,3],[-3,5,-3]].forEach(([x,y,z])=>{
        v.set(x,y,z,col).set(x,y-1,z,col).set(x,y-2,z,colD).set(x,y+1,z,C.stem)});
    }
    return v.map;
  }
  function melon(st){
    const v=Vox();
    // vine and leaves on the ground
    v.line(-5,0,4,-1,0,1,C.vine).line(-1,0,1,0,0,-4,C.vine);
    [[-4,0,2],[2,0,-4],[-2,0,-2]].forEach(([x,y,z],i)=>v.box(x-1,y,z-1,x+1,y,z+1,i%2?C.leaf:C.leafL));
    if(st===0){v.box(0,0,0,0,1,0,C.stem).set(1,2,0,C.leafL).set(-1,2,0,C.leafL);return v.map}
    const rx=st===1?2.5:4.6,ry=st===1?2:3.3,rz=st===1?2.2:3.6,cy=ry-0.3;
    v.ell(0.5,cy,0.5,rx,ry,rz,(x,y,z)=>{const a=Math.atan2(z-0.5,y-cy);const s=Math.floor((a+PI)/(TAU/12))%2;return s?C.melonD:(hash(x,y,z)<0.25?C.melonL:C.melon)});
    v.set(0,Math.round(cy+ry)+1,0,C.stemD);
    return v.map;
  }
  function pumpkin(st,rotten){
    const v=Vox();
    v.line(-5,0,-4,-1,0,-1,C.vine).line(4,0,5,1,0,1,C.vine);
    [[-4,0,-1],[3,0,3]].forEach(([x,y,z],i)=>v.box(x-1,y,z-1,x+1,y,z+1,i?C.leaf:C.leafL));
    if(st===0){v.box(0,0,0,0,1,0,C.stem).set(1,1,0,C.leaf).set(0,2,1,C.leafL);return v.map}
    const r=st===1?2.4:4.2,ry=st===1?1.9:3.1,cy=ry-0.2;
    v.ell(0,cy,0,r,ry,r,(x,y,z)=>{
      if(rotten)return hash(x,y,z)<0.3?C.rotD:(hash(z,x,y)<0.15?C.rotS:C.rot);
      const a=Math.atan2(z,x),rib=Math.abs(Math.sin(a*4))<0.28;return rib?C.pumpD:(y>cy+1?C.pumpL:C.pump)});
    const t=Math.round(cy+ry);
    v.box(0,t,0,0,t+1,0,rotten?C.rotD:C.stemD).set(1,t+1,0,rotten?C.rotD:C.leaf);
    return v.map;
  }
  function sunflower(st,n){
    const v=Vox();
    if(st===0){v.box(0,0,0,0,1,0,C.stem).set(1,2,0,C.sunG).set(-1,2,0,C.sunG);return v.map}
    const h=st===1?7:9;
    v.box(0,0,0,0,h,0,C.stem);
    v.box(1,3,0,2,3,0,C.sunG).set(3,4,0,C.sunG).box(-2,5,0,-1,5,0,C.sunG).set(-3,6,0,C.sunG);
    if(st===1){v.ell(1,h+1,0,1.2,1.2,1.2,C.sunG);return v.map}
    // flower head faces East: a disc in the y-z plane, petals around it
    const cy=h+3,cz=0;
    for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)v.set(2,cy+y,cz+z,(y+z)&1?C.discL:C.disc);
    v.box(1,cy-1,-1,1,cy+1,1,C.stemD).set(1,cy-2,0,C.stem);
    for(let i=0;i<n;i++){const a=i*TAU/n+0.2;for(const r of [2,3]){v.set(2,cy+Math.sin(a)*r,cz+Math.cos(a)*r,r===3?C.petalD:C.petal)}}
    return v.map;
  }
  const LAV_POS=[[0,0],[2,1],[-2,1],[1,-2],[-1,-3],[3,-2],[-3,-1],[1,3],[-2,3]];
  function lavender(st){
    const v=Vox();
    const n=st===0?3:9;
    LAV_POS.slice(0,n).forEach(([x,z],i)=>{
      const h=st===0?2:5+(i%3);
      for(let y=0;y<h;y++)v.set(x,y,z,y<2?C.stemD:C.sunG);
      if(st===2)for(let k=0;k<3;k++)v.set(x,h+k,z,k===2?C.lavL:(k&1?C.lav:C.lavD));
      else v.set(x,h,z,C.leafL);
    });
    return v.map;
  }
  function carrot(st,size,cracked){
    const v=Vox();
    const leafy=(n,h)=>{for(let i=0;i<n;i++){const a=i*TAU/n+0.4;for(let k=1;k<=h;k++){const r=k*0.45;v.set(Math.cos(a)*r,k,Math.sin(a)*r,k===h?C.leafL:(k&1?C.leaf:C.leafD))}}v.box(0,0,0,0,1,0,C.stem)};
    if(st===0){leafy(3,2);return v.map}
    if(st===1){leafy(5,4);return v.map}
    // ripe: an orange shoulder pokes out of the ground, bigger when the root is bigger
    const r=0.8+size*0.28,top=cracked?C.carrotK:C.carrot;
    v.disc(0,0,0,r,(x,z)=>cracked&&((x+z)&1)?C.carrotKD:(Math.hypot(x,z)>r-0.8?C.carrotD:top));
    if(size>=5)v.disc(0,1,0,r*0.55,top);
    leafy(6,4+Math.min(3,Math.floor(size/3)));
    for(let i=0;i<6;i++){const a=i*TAU/6+0.4,R=0.45*(4+Math.min(3,Math.floor(size/3)));v.set(Math.cos(a)*R,5+Math.min(3,Math.floor(size/3)),Math.sin(a)*R,C.vein)}
    return v.map;
  }
  function cactus(st,size){
    const v=Vox();
    if(st===0){v.box(0,0,0,0,1,0,C.cact).set(0,2,0,C.cactL);return v.map}
    if(st===1){v.box(0,0,0,0,3,0,C.cact).box(-1,0,0,-1,2,0,C.cactD).set(0,4,0,C.cactL);return v.map}
    const h=2+size;
    for(let y=0;y<h;y++)for(const [x,z] of [[0,0],[1,0],[0,1],[1,1]])v.set(x,y,z,(y+x+z)%3===0?C.cactD:C.cact);
    if(size>=4){const ay=Math.floor(h*0.4);v.box(-1,ay,0,-2,ay,0,C.cact);v.box(-2,ay+1,0,-2,ay+3,0,C.cact)}
    if(size>=7){const ay=Math.floor(h*0.55);v.box(2,ay,1,3,ay,1,C.cact);v.box(3,ay+1,1,3,ay+2,1,C.cact)}
    for(let y=1;y<h;y+=2)v.set(-1,y,1,C.spine);
    v.box(0,h,0,1,h,1,C.cactL).set(0,h+1,0,C.bloom).set(1,h+1,1,C.bloomD);
    return v.map;
  }
  function corn(st){
    const v=Vox();
    if(st===0){v.box(0,0,0,0,2,0,C.stem).set(1,2,0,C.leafL).set(-1,3,0,C.leaf);return v.map}
    const h=st===1?7:st===2?12:14;
    v.box(0,0,0,0,h,0,C.stemD).box(1,0,0,1,h-1,0,C.stem);
    for(let y=2;y<h-1;y+=3){const sd=(y/3)&1?1:-1;v.set(sd*2,y,0,C.leaf).set(sd*3,y+1,0,C.leafL).set(sd*4,y+1,sd,C.leafL);v.set(0,y+1,sd*2,C.leafD).set(0,y+2,sd*3,C.leaf)}
    if(st>=2){v.box(0,h+1,0,0,h+2,0,C.tassel).set(1,h+2,0,C.tassel).set(-1,h+2,0,C.tassel)}
    if(st===3){for(const [x,z,y] of [[-1,1,6],[2,-1,8]]){v.box(x,y,z,x,y+2,z,C.corn).set(x,y+1,z,C.cornD).set(x,y+3,z,C.husk)}}
    else if(st===2){v.box(-1,6,1,-1,7,1,C.husk)}
    return v.map;
  }
  /* ---------- decorations around the farm ---------- */
  function scarecrow(){
    const v=Vox();
    v.box(0,0,0,0,18,0,C.woodD);v.box(-6,12,0,6,12,0,C.woodD);
    v.box(-2,8,-1,2,14,1,(x,y,z)=>(x+y)&1?C.band:C.cap);
    for(let x=-5;x<=5;x++)v.set(x,13,0,(x&1)?C.cap:C.band);
    v.set(-6,11,0,C.straw).set(6,11,0,C.straw).set(-6,13,0,C.strawL).set(6,13,0,C.strawL);
    v.ell(0,17,0,2.2,2.2,2.2,C.sailD);v.set(-1,17,-2,C.face).set(1,17,-2,C.face);
    v.disc(0,19,0,3.6,C.strawD);v.disc(0,20,0,2,C.straw);v.disc(0,21,0,1.2,C.strawL);
    return v.map;
  }
  function fence(len){
    const v=Vox();
    for(let x=0;x<=len;x+=4)v.box(x,0,0,x,6,0,(xx,y)=>y===6?C.woodL:C.wood);
    for(let x=0;x<=len;x++){v.set(x,4,0,(x&1)?C.wood:C.woodL);v.set(x,2,0,(x&1)?C.woodL:C.wood)}
    return v.map;
  }
  function windmill(){
    const v=Vox();
    for(let y=0;y<=20;y++){const r=4-y*0.12;v.disc(0,y,0,r,(x,z)=>(y%4===0)?C.woodD:((x+z+y)&1?C.sail:C.sailD))}
    for(let y=21;y<=25;y++)v.disc(0,y,0,Math.max(0.5,3.6-(y-21)*0.8),C.roof);
    v.box(-1,0,-4,1,3,-4,C.woodD);
    return v.map;
  }
  function blades(){
    const v=Vox();
    v.box(-1,-1,0,1,1,0,C.woodD);
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      for(let i=2;i<=11;i++){const x=dx*i,y=dy*i;v.set(x,y,0,C.wood);if(i>3){v.set(x+dy,y+dx,0,i%3?C.sail:C.sailD);v.set(x+2*dy,y+2*dx,0,C.sail)}}
    }
    return v.map;
  }
  function chest(){
    const v=Vox();
    v.box(-4,0,-3,4,4,3,(x,y,z)=>y===4?C.chestL:(Math.abs(x)===4||Math.abs(z)===3?C.chestD:C.chest));
    v.box(-4,5,-3,4,6,3,(x,y,z)=>y===6?C.chestL:C.chest);
    for(let y=0;y<=6;y++){v.set(-4,y,-3,C.gold);v.set(4,y,-3,C.gold);v.set(-4,y,3,C.gold);v.set(4,y,3,C.gold)}
    v.box(-1,3,4,1,5,4,C.gold).set(0,4,4,C.face);
    for(const [x,z] of [[-2,0],[1,1],[2,-1]])v.set(x,7,z,C.gold);
    return v.map;
  }
  function pest(){
    const v=Vox();
    for(let i=0;i<5;i++)v.set(i-2,0,(i&1)?1:0,i===4?C.pestH:(i&1?C.pestL:C.pest));
    v.set(2,1,0,C.pestH).set(3,1,-1,C.face).set(3,1,1,C.face);
    return v.map;
  }
  function spark(){
    const v=Vox();v.set(0,0,0,C.spark).set(1,0,0,C.sparkD).set(-1,0,0,C.sparkD).set(0,1,0,C.sparkD).set(0,-1,0,C.sparkD).set(0,0,1,C.sparkD).set(0,0,-1,C.sparkD);
    return v.map;
  }
  /* ---------- scenery around the farm ---------- */
  function tuft(k){
    const v=Vox();
    if(k===0){[[0,0],[1,1],[-1,1],[1,-1]].forEach(([x,z],i)=>v.box(x,0,z,x,1+(i%2),z,i%2?C.grassL:C.grass))}
    else if(k===1){v.ell(0,1.5,0,2.4,2,2.4,(x,y,z)=>hash(x,y,z)<0.35?C.bushL:C.bush)}
    else if(k===2){v.box(-1,0,-1,1,0,1,C.rock).box(0,1,0,1,1,0,C.rockD).set(-1,1,0,C.rock)}
    else{v.box(0,0,0,0,2,0,C.stem).set(0,3,0,0xf2c94a).set(1,3,0,C.flowerB).set(-1,3,0,C.flowerB).set(0,3,1,C.flowerB).set(0,3,-1,C.flowerB)}
    return v.map;
  }

  /* which model a crop shows at its growth */
  function cropKey(c){
    if(!c)return '';
    const p=c.p,ripe=p>=1;
    switch(c.t){
      case 'Rau':return 'Rau'+(ripe?2:p>=0.45?1:0);
      case 'Lua':return 'Lua'+(ripe?3:p>=0.65?2:p>=0.3?1:0);
      case 'Ot':return 'Ot'+(ripe?3:p>=0.6?2:p>=0.25?1:0);
      case 'Dua':return 'Dua'+(ripe?2:p>=0.4?1:0);
      case 'Bi':return 'Bi'+(ripe?(c.r?'r':'2'):p>=0.45?'1':'0');
      case 'Hd':return 'Hd'+(ripe?'2_'+Math.max(6,Math.min(16,c.s||10)):p>=0.4?'1':'0');
      case 'Ov':return 'Ov'+(ripe?2:p>=0.4?1:0);
      case 'Cr':return 'Cr'+(ripe?'2_'+(c.s||1)+(c.k?'k':''):p>=0.45?'1':'0');
      case 'Xr':return 'Xr'+(ripe?'2_'+(c.s||0):p>=0.45?'1':'0');
      case 'Ng':return 'Ng'+(ripe?3:p>=0.6?2:p>=0.25?1:0);
    }
    return c.t;
  }
  function crop(key){
    const t=key.slice(0,2),st=key.slice(2);
    switch(t){
      case 'Ra':return spinach(+key.slice(3));
      case 'Lu':return rice(+key.slice(3));
      case 'Ot':return chili(+st);
      case 'Du':return melon(+key.slice(3));
      case 'Bi':return st==='r'?pumpkin(2,true):pumpkin(+st);
      case 'Hd':{const [s,n]=st.split('_');return sunflower(+s,+n||10)}
      case 'Ov':return lavender(+st);
      case 'Cr':{const [a,b]=st.split('_');return a==='2'?carrot(2,parseInt(b,10)||1,/k$/.test(b)):carrot(+a)}
      case 'Xr':{const [a,b]=st.split('_');return a==='2'?cactus(2,+b||0):cactus(+a)}
      case 'Ng':return corn(+st);
    }
    return Vox().map;
  }
  return {scarecrow,fence,windmill,blades,chest,pest,robot,eyes,bulb,antenna,arm,HATS,crop,cropKey,spark,tuft,hash};
})();
