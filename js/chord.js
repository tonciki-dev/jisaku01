const output=document.getElementById("output");
document.getElementById("lyrics").addEventListener("input",function(){
output.innerHTML=this.value.replace(/\[(.*?)\]/g,"<strong>$1</strong>");
});
