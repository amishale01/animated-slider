let nextdom=document.getElementById("next")
let previousdom=document.getElementById("previous")
let carouseldom=document.querySelector(".carousel")
let listitemdom=document.querySelector(".carousel .list")
let thumbnaildom=document.querySelector(".carousel .thumbnail")

nextdom.onclick=function(){
    showSlider("next")
}
previousdom.onclick=function(){
    showSlider("previous")
}
let timeRunning=3000;
let runTimeout;
function showSlider(type){
    let itemSlider=document.querySelectorAll(".carousel .list .item")
    let itemThumbnail=document.querySelectorAll(".carousel .thumbnail .item")

    if(type==="next"){
        listitemdom.appendChild(itemSlider[0]);
        thumbnaildom.appendChild(itemThumbnail[0]);
        carouseldom.classList.add("next");
    }else{
        let positionlastitem=itemSlider.length-1;
        listitemdom.prepend(itemSlider[positionlastitem]);
        thumbnaildom.prepend(itemThumbnail[positionlastitem]);
        carouseldom.classList.add("previous");
    }
    clearTimeout(runTimeout);
    runTimeout=setTimeout(()=>{
        courseldom.classList.remove("next")
        courseldom.classList.remove("previous")
    },timeRunning)
}