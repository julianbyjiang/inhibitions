document.getElementById("nav_snowflake-icon").addEventListener("click", toggleNav);

function toggleNav() {
    document.getElementById("nav_snowflake-icon").classList.toggle("spin-animation");
    document.getElementById("nav_snowflake-icon").classList.toggle("spinback-animation");
    
    document.getElementById("nav").classList.toggle("collapse");
}