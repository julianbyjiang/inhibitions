
document.getElementById("buttons").addEventListener("mouseover", mouseOver);
document.getElementById("buttons").addEventListener("mouseout", mouseOut);

function mouseOver() {
    document.getElementById("glare").style.opacity = 1;
    /* 
    document.getElementById("not-glare").style.right = "-40px";
    document.getElementById("glare").style.right = "-40px";
    */
}

function mouseOut() {
    document.getElementById("glare").style.opacity = 0;
    /*
    document.getElementById("not-glare").style.right = "-20%";
    document.getElementById("glare").style.right = "-20%";
    */
}