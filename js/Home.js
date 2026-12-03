const professions=[
    "Java Full Stack Developer",
    "Software Developer",
    "Web Developer"
]
let profIndex=0;
let charIndex=0;
let deleting=false;

const profession=document.getElementById("profession");

function typeEffect(){
    if(!deleting){
        profession.textContent=professions[profIndex].substring(0,charIndex+1);
        charIndex++;

        if(charIndex==professions[profIndex].length){
            deleting=true;
            setTimeout(typeEffect,1500);
            return;
        }
    }
    else{
        profession.textContent=professions[profIndex].substring(0,charIndex-1);
        charIndex--;

        if(charIndex==0){
            deleting=false;
            profIndex++;
            if(profIndex==professions.length){
                profIndex=0;
            }
        }
    }
    setTimeout(typeEffect,deleting ? 60 : 120);
}
typeEffect();