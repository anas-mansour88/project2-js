console.log("anas");
var mymodel= document.querySelector(".my-modle");
var imges=Array.from(document.querySelectorAll(".product-img"));

var leftbtn=document.querySelector(".left-btn");
var closebtn=document.querySelector(".close-btn");

var rightbtn=document.querySelector(".right-btn");
// edit
var modleimg=document.querySelector(".modle-img");

// edit 
var currantindex=0;

for(var i=0;i<imges.length;i++){
imges[i].onclick = function(e){
    console.log("hi");
    // edit
    mymodel.classList.remove("d-none");
    modleimg.setAttribute("src" ,e.target.getAttribute("src"));
    // edit
    currantindex=imges.indexOf(e.target);
}

}


rightbtn.onclick = function(){
    currantindex++;
    if(currantindex==imges.length){
     currantindex=0; 
    }
   
    modleimg.setAttribute("src",imges[currantindex].getAttribute("src"));

  
}


closebtn.onclick =function(){
  // edit
  mymodel.classList.add("d-none");
}

var leftbtn=document.querySelector(".left-btn");
leftbtn.onclick = function(){
    currantindex--;
    if(currantindex==-1){
    currantindex=imges.length; 
    }
    modleimg.setAttribute("src",imges[currantindex].getAttribute("src"));
}
