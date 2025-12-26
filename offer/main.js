const offers=document.querySelector(".offer-items");
const next=document.querySelector("#btn-2");
  const prev=document.querySelector("#btn-1");
  let index=0;
  function slide(to){
     const total=offers.children.length;
      index=(index+to+total)%total;
     offers.style.transform=`translateX(-${index*100}%)`;
 }; 
 next.onclick=()=>slide(1);
 prev.onclick=()=>slide(-1);
// setInterval(()=>slide(1),3000);