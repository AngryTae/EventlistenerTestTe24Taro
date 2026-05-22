console.log("Det Funkar")

document.addEventListener("keydown", (event)=>{
    
    console.log(event.key)

    if(event.key=="b"){
        document.getElementById("Taro").style="color:blue"
    }
    else{
        document.body.style="background-color:red";
    }
})