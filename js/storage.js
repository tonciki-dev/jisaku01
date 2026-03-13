const lyrics=document.getElementById("lyrics");
lyrics.addEventListener("input",()=>{
localStorage.setItem("lyrics",lyrics.value);
});
window.onload=()=>{
const saved=localStorage.getItem("lyrics");
if(saved)lyrics.value=saved;
};
