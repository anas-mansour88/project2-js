console.log("anas");
var mymodel= document.querySelector(".my-modle");
var imges=Array.from(document.querySelectorAll(".product-img"));

var lefitbtn=document.querySelector(".lefit-btn");
var closebtn=document.querySelector(".close-btn");

var rightbtn=document.querySelector(".right-btn");
var modleimg=document.querySelector(".modleimg");

for(var i=0;i<imges.length;i++){
imges[i].onclick = function(e){
    console.log("hi");
     modleimg.classList.remove("d-none");
    modleimg.setAttribute("src" ,e.target.getAttribute("src"));
}
}


var currantindex=0;

rightbtn.onclick = function(){
    currantindex++;
   
    modleimg.setAttribute("src",imges[currantindex].getAttribute("src"));
}


closebtn.onclick =function(){
  modleimg.classList.add("d-none");
}


lefitbtn.onclick =function(){
      currantindex--;
    modleimg.setAttribute("src",imges[currantindex].getAttribute("src"));
}
