var btnnext=document.getElementById("next");
var btnclose=document.getElementById("close");
var btnprev=document.getElementById("prev");
var boxcontainer=document.getElementById("box-container")
var boxitem=document.getElementById("box-item");
var images=document.querySelectorAll(".img-gallrey img")
 

var imgarr=[];

for(i=0;i<images.length;i++){
    imgarr.push(images[i])
}

var currentindex=0;

function showimage(index){
    boxitem.style.backgroundImage="url("+imgarr[index].src +")";
}

for(let j=0;j<imgarr.length;j++) (function(){
    imgarr[j].addEventListener ("click",function(){
        boxcontainer.style.display = "flex";
        currentindex=j
       
        showimage(currentindex);
    })
})
(j);

btnclose.addEventListener ("click",function (){
    
    boxcontainer.style.display="none"
});
btnnext.addEventListener("click",function(){
    currentindex++;
    if(currentindex === imgarr.length){
        currentindex=0;
    }
    showimage(currentindex)

});

btnprev.addEventListener("click",function(){
    currentindex--;
    if(currentindex<0){
        currentindex=imgarr.length-1;
    }
    showimage(currentindex);
})
boxcontainer.addEventListener("click",function(e){
    if(e.target === boxcontainer){
        boxcontainer.style.display="none"
    }
})