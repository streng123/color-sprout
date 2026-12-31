'use strict';
// A four-connected map gives every open coloring region a stable ID, including
// tiny islands. The outline stays unchanged, so previously saved paint aligns.
function labelColoringRegions(ink,w,h){
 const n=w*h,labels=new Int32Array(n),sizes=[0],boundary=[false],seeds=[-1],queue=new Int32Array(n);
 let id=0;
 for(let i=0;i<n;i++){
  if(ink[i]||labels[i])continue;
  let head=0,tail=0,touchesEdge=false;labels[i]=++id;queue[tail++]=i;
  while(head<tail){
   const j=queue[head++],x=j%w;
   if(x===0||x===w-1||j<w||j>=n-w)touchesEdge=true;
   if(x>0&&!ink[j-1]&&!labels[j-1]){labels[j-1]=id;queue[tail++]=j-1}
   if(x<w-1&&!ink[j+1]&&!labels[j+1]){labels[j+1]=id;queue[tail++]=j+1}
   if(j>=w&&!ink[j-w]&&!labels[j-w]){labels[j-w]=id;queue[tail++]=j-w}
   if(j<n-w&&!ink[j+w]&&!labels[j+w]){labels[j+w]=id;queue[tail++]=j+w}
  }
  sizes.push(tail);boundary.push(touchesEdge);seeds.push(i);
 }
 return {labels,sizes,boundary,seeds};
}
// Close only narrow gaps that actually separate coloring regions. Already
// isolated white spaces, even tiny ones, should never be swallowed by closing.
function sealContourGaps(mask,w,h,radius=3){
 if(w<5||h<5||radius<1)return mask;
 const n=w*h,a=new Uint8Array(n),b=new Uint8Array(n),c=new Uint8Array(n),closed=new Uint8Array(n);
 // Morphological closing (dilation then erosion), using separable windows.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;for(let k=Math.max(-radius,-x);k<=Math.min(radius,w-1-x);k++)if(mask[i+k]){a[i]=1;break}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;for(let k=Math.max(-radius,-y);k<=Math.min(radius,h-1-y);k++)if(a[i+k*w]){b[i]=1;break}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;c[i]=1;for(let k=Math.max(-radius,-x);k<=Math.min(radius,w-1-x);k++)if(!b[i+k]){c[i]=0;break}}
 let added=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x,v=1;for(let k=Math.max(-radius,-y);k<=Math.min(radius,h-1-y);k++)if(!c[i+k*w]){v=0;break}closed[i]=mask[i]||v?1:0;if(closed[i]&&!mask[i])added++}
 if(!added)return mask;
 // Preserve open accents (smiles, fur, rays) unless closing a narrow gap
 // separates at least two usable areas. A tiny enclosed original region is
 // kept unchanged; a tiny NEW area must have at least nine pixels.
 const before=labelColoringRegions(mask,w,h),after=labelColoringRegions(closed,w,h);
 const minArea=Math.max(9,Math.min(20,Math.floor(n*.000025))),owners=new Int32Array(after.sizes.length),counts=new Uint32Array(before.sizes.length);
 for(let i=0;i<n;i++){let k=after.labels[i],j=before.labels[i];if(k&&j&&!owners[k]&&after.sizes[k]>=minArea){owners[k]=j;counts[j]++}}
 const out=mask.slice();for(let i=0;i<n;i++)if(!mask[i]&&closed[i]&&counts[before.labels[i]]>1)out[i]=1;
 return out;
}
// Turn rendered outline opacity into a segmentation once per opened page.
// A stronger threshold keeps antialiased white gaps available. The displayed
// outline remains a separate layer, so color can extend beneath its edges.
function buildColoringRegions(alpha,w,h,sealRadius=3){
 const n=w*h,raw=new Uint8Array(n);
 for(let i=0;i<n;i++)raw[i]=alpha[i]>96?1:0;
 const ink=sealRadius?sealContourGaps(raw,w,h,sealRadius):raw;
 const map=labelColoringRegions(ink,w,h);
 // Reassign every originally open pixel covered by an invisible seal.
 // The split remains intact because labels never merge; even a white sliver
 // inside a repaired gap has a color owner and can be tapped directly.
 const queue=new Int32Array(n);
 function spread(labels,allow,maxDepth=0){
  let head=0,tail=0;const distance=maxDepth?new Uint8Array(n):null;
  const canGrow=j=>!labels[j]&&allow(j);
  for(let i=0;i<n;i++)if(labels[i]){
   const x=i%w;
   if((x>0&&canGrow(i-1))||(x<w-1&&canGrow(i+1))||(i>=w&&canGrow(i-w))||(i<n-w&&canGrow(i+w)))queue[tail++]=i;
  }
  const assign=(j,owner,depth)=>{if(canGrow(j)){labels[j]=owner;if(distance)distance[j]=depth;queue[tail++]=j}};
  while(head<tail){
   const i=queue[head++],depth=distance?distance[i]+1:0;
   if(maxDepth&&depth>maxDepth)continue;
   const x=i%w,owner=labels[i];
   if(x>0)assign(i-1,owner,depth);
   if(x<w-1)assign(i+1,owner,depth);
   if(i>=w)assign(i-w,owner,depth);
   if(i<n-w)assign(i+w,owner,depth);
  }
 }
 spread(map.labels,j=>!raw[j]);
 // Now extend colors under the visible ink, without crossing or recoloring any
 // existing open region. Neighboring colors meet under the outline, not at a
 // white fringe. Thick, fully black printed details stay black.
 const paintLabels=map.labels.slice();
 spread(paintLabels,()=>true,6);
 return {...map,paintLabels,w,h};
}
// Exact hits always win. If a pencil touches the edge instead of the open
// area, look just a few canvas pixels away; a tie favors the tiny enclosed
// region rather than accidentally coloring the large page background.
function coloringRegionAt(map,x,y,radius=7){
 if(!map)return 0;
 x=Math.floor(x);y=Math.floor(y);
 const {w,h,labels,sizes,boundary}=map;
 if(x<0||y<0||x>=w||y>=h)return 0;
 const direct=labels[y*w+x];if(direct)return direct;
 let best=0,bestDist=radius*radius+1;
 for(let yy=Math.max(0,y-radius);yy<=Math.min(h-1,y+radius);yy++)for(let xx=Math.max(0,x-radius);xx<=Math.min(w-1,x+radius);xx++){
  const id=labels[yy*w+xx],d=(yy-y)**2+(xx-x)**2;
  if(!id||d>radius*radius)continue;
  if(d<bestDist||(d===bestDist&&best&&(boundary[best]&&!boundary[id]||boundary[best]===boundary[id]&&sizes[id]<sizes[best]))){best=id;bestDist=d}
 }
 return best;
}
function colorRegionPixels(data,map,id,r,g,b){
 if(!id)return false;
 const labels=map.paintLabels;
 for(let i=0;i<labels.length;i++)if(labels[i]===id){const p=i*4;data[p]=r;data[p+1]=g;data[p+2]=b;data[p+3]=255}
 return true;
}
