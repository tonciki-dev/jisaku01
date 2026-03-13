function addSection(name){
document.getElementById("lyrics").value += "\n[" + name + "]\n";
}
function toggleHelp(){
document.getElementById("helpModal").classList.toggle("hidden");
}
function changeTheme(){
document.body.className=document.getElementById("themeSelect").value;
}
