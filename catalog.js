'use strict';
// Catalog grouping is independent of page IDs, saved artwork, and original metadata.
const CLASSIC_ART='Classic art';
const isCurrentArt=p=>p.illustrated===true&&!p.personal;
const isClassicArt=p=>!p.illustrated&&!p.personal;
function bookCategories(hasPersonal){
 return ['All',CLASSIC_ART,'Favorites','Recent','Animals','Magic','Space','Nature','Things','Treats','Free draw',...(hasPersonal?['My pictures']:[])];
}
function bookPageCategory(p){
 return isClassicArt(p)&&p.id!=='blank'?CLASSIC_ART:p.cat;
}
function filterBookPages(allPages,{category='All',favorites=new Set(),recent=[],difficulty='All',query=''}={}){
 const choices=category==='My pictures'?allPages.filter(p=>p.personal).reverse():
  category==='Recent'?[...new Set(recent)]:
  category==='Favorites'?allPages.filter(p=>favorites.has(p.id)):
  category===CLASSIC_ART?allPages.filter(isClassicArt):
  category==='Free draw'?allPages.filter(p=>p.id==='blank'):
  allPages.filter(p=>isCurrentArt(p)&&(category==='All'||p.cat===category));
 const q=query.trim().toLowerCase();
 return choices.filter(p=>(difficulty==='All'||p.level===difficulty)&&
  (!q||[p.name,p.cat,p.level,bookPageCategory(p)].join(' ').toLowerCase().includes(q)));
}
function suggestedBookPages(allPages,hasSaved){
 const current=allPages.filter(isCurrentArt),fresh=current.filter(p=>!hasSaved(p));
 return fresh.length?fresh:current;
}
