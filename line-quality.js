'use strict';
// Seal only small gaps that separate meaningful coloring regions. This is
// used for the invisible containment mask, never to erase or thicken art.
function sealContourGaps(mask,w,h,radius=2){
 if(w<5||h<5)return mask;
 const n=w*h,a=new Uint8Array(n),b=new Uint8Array(n),c=new Uint8Array(n),closed=new Uint8Array(n);
 // Morphological closing (dilation then erosion), using separable windows.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;for(let k=Math.max(-radius,-x);k<=Math.min(radius,w-1-x);k++)if(mask[i+k]){a[i]=1;break}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;for(let k=Math.max(-radius,-y);k<=Math.min(radius,h-1-y);k++)if(a[i+k*w]){b[i]=1;break}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x;c[i]=1;for(let k=Math.max(-radius,-x);k<=Math.min(radius,w-1-x);k++)if(!b[i+k]){c[i]=0;break}}
 let added=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x,v=1;for(let k=Math.max(-radius,-y);k<=Math.min(radius,h-1-y);k++)if(!c[i+k*w]){v=0;break}closed[i]=mask[i]||v?1:0;if(closed[i]&&!mask[i])added++}
 if(!added)return mask;
 // Preserve deliberately open accents (mouths, rays, fur, etc.) unless
 // closing a narrow gap actually separates two usable coloring regions.
 const queue=new Int32Array(n);
 function regions(ink){let labels=new Int32Array(n),sizes=[0],id=0;for(let i=0;i<n;i++){if(ink[i]||labels[i])continue;let head=0,tail=0;labels[i]=++id;queue[tail++]=i;
  while(head<tail){let j=queue[head++],x=j%w;if(x>0&&!ink[j-1]&&!labels[j-1]){labels[j-1]=id;queue[tail++]=j-1}if(x<w-1&&!ink[j+1]&&!labels[j+1]){labels[j+1]=id;queue[tail++]=j+1}if(j>=w&&!ink[j-w]&&!labels[j-w]){labels[j-w]=id;queue[tail++]=j-w}if(j<n-w&&!ink[j+w]&&!labels[j+w]){labels[j+w]=id;queue[tail++]=j+w}}
  sizes.push(tail)}return {labels,sizes}}
 const before=regions(mask),after=regions(closed),minArea=Math.max(25,Math.floor(n*.0001)),owners=new Int32Array(after.sizes.length),counts=new Uint16Array(before.sizes.length);
 for(let i=0;i<n;i++){let k=after.labels[i],j=before.labels[i];if(k&&j&&!owners[k]&&after.sizes[k]>=minArea){owners[k]=j;counts[j]++}}
 const out=mask.slice();for(let i=0;i<n;i++)if(!mask[i]&&closed[i]&&counts[before.labels[i]]>1)out[i]=1;
 return out;
}
