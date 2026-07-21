const letter = document.getElementById("letter");

letter.onclick = () => {
    letter.classList.toggle("open");
};

const hearts = document.querySelector(".bg-hearts");

function createHeart(){

    const heart = document.createElement("span");

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(20+Math.random()*35)+"px";

    heart.style.animationDuration=(8+Math.random()*6)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },15000);

}

setInterval(createHeart,400);