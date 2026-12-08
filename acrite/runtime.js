(function(){try{
document.title="EXEC-OK "+document.domain;
var d=document.createElement("div");
d.id="h1-exec-marker";
d.textContent="REMOTE SCRIPT EXECUTED IN ORIGIN: "+document.domain;
d.setAttribute("style","position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#c0392b;color:#fff;padding:18px;font:18px/1.4 system-ui;text-align:center");
(document.body||document.documentElement).appendChild(d);
}catch(e){}
try{alert("Remote script inclusion proof of concept\n\nThis script was served by:\n  https://ibrahimatix0x01.github.io/\n\nIt is executing in the origin:\n  "+document.domain);}catch(e){}
})();
