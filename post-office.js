// One transparent sprite per lighting mode. Keep the landmark on the same
// isometric footprint and use its silhouette for picking and all previews.
export function postOffice(night, scale, slope) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(227 * scale);
  canvas.height = Math.round(208.5 * scale);
  const g = canvas.getContext("2d");
  g.scale(canvas.width / 227, canvas.height / 208.5);
  g.translate(113.5, 155);
  g.scale(.82, .82);
  g.lineJoin = g.lineCap = "round";
  const ink = night ? "#171b33" : "#263446";
  const ivory = night ? "#ffddb0" : "#fff1cf";
  const trim = night ? "#bf7963" : "#c4865f";
  const red = night ? "#c13e3f" : "#dd503f";
  const wine = night ? "#702637" : "#9c3434";
  const gold = night ? "#ffc65c" : "#ed9a36";
  const teal = night ? "#26485d" : "#347277";
  const pale = night ? "#ffe6a2" : "#fde1a4";
  function polygon(points, color, stroke, width=1) {
    g.beginPath();
    for (let i=0;i<points.length;i+=2) g.lineTo(points[i],points[i+1]);
    g.closePath();
    g.fillStyle=color; g.fill();
    if (stroke) { g.lineWidth=width; g.strokeStyle=stroke; g.stroke(); }
  }
  function rect(x,y,w,h,paint,radius=0) {
    g.fillStyle=paint;
    g.beginPath(); g.roundRect(x,y,w,h,radius); g.fill();
  }
  function oval(x,y,w,h,paint) {
    g.beginPath(); g.ellipse(x,y,w,h,0,0,Math.PI*2);
    g.fillStyle=paint; g.fill();
  }
  function line(x,y,u,v,width,paint) {
    g.beginPath(); g.moveTo(x,y); g.lineTo(u,v);
    g.lineWidth=width; g.strokeStyle=paint; g.stroke();
  }
  function gradient(a,b,colors) {
    const fill=g.createLinearGradient(0,a,0,b);
    colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
    return fill;
  }
  function slab(a,b,w,d,z,h,left,right,top) {
    const x=a-b, y=(a+b)*slope-z, l=x-d, r=x+w, m=r-d;
    const p=y+d*slope,q=y+w*slope,t=p+w*slope;
    polygon([l,p,m,t,m,t-h,l,p-h],left);
    polygon([m,t,r,q,r,q-h,m,t-h],right);
    polygon([x,y-h,r,q-h,m,t-h,l,p-h],top);
  }
  function block(a,b,z,h,...colors) {
    slab(-a,-b,2*a,2*b,z,h,...colors);
  }
  function face(side, draw) {
    g.save();
    g.translate(side?18:-122,side?122*slope:-18*slope);
    g.transform(1,side?-slope:slope,0,1,0,0);
    draw();
    g.restore();
  }
  function windowBay(x,w,door=false) {
    const y=door?-68:-65, h=door?58:47;
    const cap=w/2;
    const round=[cap,cap,0,0];
    rect(x-2,y-2,w+4,h+5,wine,round);
    rect(x-2,y-3,w+4,h+3,ivory,round);
    rect(x,y,w,h,ink,round);
    rect(x+3,y+3,w-6,h-6,gradient(y,y+h,night
      ? ["#ff9032","#fff1a9","#ffad55","#af5147"]
      : ["#275067","#50949a","#a0c9bc","#47788b"]),round);
    const m=x+cap;
    rect(x+3,y+cap,w-6,2.8,ink);
    rect(m-1.2,y+3,2.4,h-4,ink);
    for(const d of [-1,1])line(m,y+cap,m+d*(cap-4)*.69,y+cap-(cap-4)*.69,1.6,ink);
    if(door){
      rect(x+2,-21,w-4,9,teal);
      for(const d of [-1,1])line(m+d*3,-36,m+d*3,-28,1.6,gold);
    } else {
      rect(x+3,-30,w-6,2,ink);
      rect(x-3,-19,w+6,4,trim);
      rect(x-3,-20,w+6,2,ivory);
      polygon([x+4,-38,x+w-4,-50,x+w-4,-45,x+4,-33],"#fffbe642");
    }
  }
  // Limestone base, recessed arches and a brass-framed glazed entrance.
  block(76,58,0,6,"#b07460","#704257","#e3b789");
  block(73,55,6,5,ivory,trim,"#ffdfae");
  block(70,52,11,85,red,wine,ink);
  face(false,()=>{
    rect(0,-90,140,16,"#6e1f3266");
    for(const x of [2,39,96,133]){
      rect(x,-77,5,66,"#932438");
      rect(x,-77,3,66,"#ff9468");
      rect(x-1,-19,7,8,ivory);
    }
    windowBay(11,24);
    windowBay(50,40,true);
    windowBay(105,24);
    for(const x of [41,99]){
      rect(x-1.5,-55,3,19,ink);
      rect(x-4.6,-53,9.2,13,ink,3);
      rect(x-3,-51,6,9,night?"#fffad0":pale,2);
      rect(x-3,-55,6,2,gold);
    }
  });
  face(true,()=>{
    rect(0,-90,104,17,"#311f3644");
    for(const x of [9,41,73])windowBay(x,22);
    rect(0,-87,104,3,trim);
    rect(0,-80,104,2,trim);
  });
  for(let i=3;i>0;i--){
    slab(-25,53,50,i*6,0,4*(4-i),i%2?trim:"#db9777","#904c47",ivory);
  }
  // Enamel nameplate hung below the eaves.
  face(false,()=>{
    rect(15,-95,110,23,ink,4);
    rect(16,-96,108,22,gold,4);
    rect(17.5,-94.5,105,19,ink,3);
    g.font="900 15px Arial, sans-serif";
    g.textAlign="center";
    g.fillStyle="#fff1c6";
    [..."CONTACT"].forEach((c,i)=>g.fillText(c,31+13*i,-79.4));
    for(const x of [22,118])oval(x,-85,1.4,1.4,gold);
  });
  // A shallow folded copper roof. The ribs follow the slope of each plane.
  block(76,58,96,4,ink,"#162339",teal);
  block(76,58,100,2.5,ivory,trim,teal);
  const ridge=92*slope-129, eave=134*slope-102;
  polygon([-134,-18*slope-102,18,eave,18,ridge,-92,-18*slope-129],
    gradient(-132,-46,night?["#34516a","#23394f"]:["#51898c","#235465"]));
  polygon([18,eave,134,18*slope-102,92,18*slope-129,18,ridge],night?"#1a3146":"#244653");
  for (let i=0;i<=10;i++) {
    const u=i/10;
    line(-134+152*u,-18*slope-102+152*slope*u,-92+110*u,-18*slope-129+110*slope*u,1.6,"#a4e1d14d");
  }
  for(let i=0;i<=7;i++) {
    const u=i/7;
    line(18+116*u,eave-116*slope*u,18+74*u,ridge-74*slope*u,1.6,"#72afc243");
  }
  block(56,38,128,4,ink,"#15283c",night?"#385264":"#659494");
  block(49,31,132,2,teal,ink,night?"#2b394e":"#3e6e78");
  oval(6,-131,62,10,"#10193265");
  // A dimensional letter with folded paper, wings and a heart wax seal.
  g.save();
  g.translate(0,-148);
  g.transform(1,.075,0,1,0,0);
  for(const sign of [-1,1]){
    g.save();g.scale(sign,1);
    rect(29,6,6,19,ink,2);
    rect(30,6,2,19,gold);
    for(let j=0;j<3;j++){
      const y=-16+j*10, end=88-j*9;
      polygon([40,y,end,y-5,end-6,y+4,40,y+8],"#8c4838",ink,2);
      polygon([40,y-1,end,y-6,end-6,y+1,40,y+6],gold);
      line(46,y-1,end-2,y-6,1.5,ivory);
    }
    g.restore();
  }
  rect(-47,-30,100,66,ink,9);
  rect(-47,-30,98,64,"#bc453c",8);
  rect(-52,-34,100,66,ink,9);
  rect(-50,-32,96,62,red,8);
  rect(-46,-28,88,54,"#fff3cd",5);
  polygon([-45,23,-45,-22,-2,3,41,-22,41,23],"#e6aa77");
  polygon([-45,24,-2,-5,41,24,38,26,-42,26],"#fff4d4");
  polygon([-45,-24,-2,12,41,-24,40,-26,-44,-26],"#b84236");
  polygon([-45,-25,-2,6,41,-25,39,-28,-43,-28],"#fffdf0");
  oval(-2,6,12,12,"#91303c");
  oval(-2,4,12,12,"#f3413d");
  oval(-2,4,9.5,9.5,"#c12636");
  g.beginPath(); g.moveTo(-2,10);
  g.bezierCurveTo(-15,1,-6,-4,-2,1);
  g.bezierCurveTo(2,-4,11,1,-2,10);
  g.fillStyle="#fff5db";g.fill();
  g.restore();
  // A curbside letter box and a pair of clipped bay trees.
  for(const x of [-118,32]){
    const y=x<0?9:58;
    oval(x+4,y,12,4,"#281e3545");
    rect(x-6,y-12,12,12,"#814442",2);
    rect(x-8,y-13,16,4,trim,1);
    rect(x-1.5,y-23,3,12,ink);
    oval(x,y-26,10,13,"#164948");
    oval(x-3,y-29,7,9,night?"#317467":"#55a271");
    oval(x-4,y-34,4,3,night?"#72a280":"#bdd97c");
  }
  g.save();
  g.translate(14,0);
  oval(-15,58,13,4,"#3c253741");
  rect(-27,52,18,6,ink,2);
  rect(-26,29,16,25,wine,3);
  rect(-26,29,12,23,red,3);
  rect(-28,25,20,7,"#971f31",3);
  rect(-28,24,20,5,"#fa5943",3);
  rect(-25,32,10,3,ink,1);
  rect(-24,39,8,6,ivory,1);
  g.restore();
  return canvas;
}
