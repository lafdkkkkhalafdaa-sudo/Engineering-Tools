'use strict';
const MasonryData=(()=>{
 const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
 const types=['الطوب الأحمر المصمت','الطوب الأحمر المفرغ','الطوب الأسمنتي المصمت','البلوك الأسمنتي المفرغ','البلوك الأسمنتي المعزول','البلوك الحراري','بلوك الخرسانة الخلوية AAC','الطوب الجيري','طوب مخصص'];
 const library=types.map((name,i)=>({id:'preset-'+i,name,length:i<2?25:39,width:i<2?12:20,height:i<2?6:19,dimensionBasis:'actual',nominalLength:40,nominalHeight:20}));
 const layer=()=>({thickness:20,brick:{...library[3]},orientation:'stretcher',jointH:1,jointV:1,countMethod:'geometry',brickRate:12.5,brickWaste:0,mortarMethod:'geometry',mortarRate:.015,mortarWaste:0,cementWaste:0,sandWaste:0,productWaste:0,mix:{cement:1,sand:4,dry:1.33,density:1440,bag:50},productName:'مونة جاهزة / لاصق حسب المصنع',productBasis:'area',productBag:25,brickPriceUnit:'each',brickVolumeBasis:'external',pallet:100,cementPriceUnit:'bag',sandPriceUnit:'volume',sandDensity:1.6,productPriceUnit:'bag',prices:{brick:0,cement:0,sand:0,product:0}});
 const item=()=>({id:id(),name:'',classification:'المباني الخارجية',building:'',floor:'',zone:'',unit:'area',cavity:0,wall:{shape:'rectangle',basis:'net',count:1,length:10,height:3,height2:3,area:30,thickness:20,slab:0,beam:0,openingPolicy:'all',threshold:0,deductions:[]},layers:[layer()],labor:{method:'area',rate:0,brickBasis:'installed',workers:1,days:1},extras:[]});
 const project=()=>({version:1,id:id(),meta:{name:'مشروع مبانٍ جديد',owner:'',contractor:'',engineer:'',location:'',date:new Date().toLocaleDateString('en-CA'),number:'',revision:'',notes:'',company:'',country:'SA',currency:'SAR',terms:''},mode:'quick',rounding:'project',items:[],extras:[],pricing:{overhead:0,overheadBase:'direct',risk:0,riskBase:'afterOverhead',profit:0,profitMethod:'markup',profitBase:'cost',tax:0,taxBase:'beforeTax'}});
 return {id,types,library,layer,item,project};
})();
if(typeof module!=='undefined')module.exports=MasonryData;
