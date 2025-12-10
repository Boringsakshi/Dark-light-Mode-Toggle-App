let heading = document.getElementById("heading");
let modes = document.getElementById("modes");

modes.addEventListener("click",()=>{
    if (document.body.style.backgroundColor === "black")
{
        document.getElementById("myImg").src = "dark_mode_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
        document.body.style.backgroundColor="white";
        heading.innerText="LIGHT MODE";
        heading.style.color="black";
    }
    else{
         document.getElementById("myImg").src = "brightness_4_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
        document.body.style.backgroundColor="black";
        heading.innerText="DARK MODE";
           heading.style.color="white";
    }
})