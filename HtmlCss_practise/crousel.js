let ml=0;
let p=document.getElementById("parent")

setInterval(()=>
{
    p.style.marginLeft=-ml+"%";
    ml=ml+100;
    p.style.transition="2s";
    setTimeout(()=>
    {
        if(ml>400)
        {
            p.style.marginLeft="0%";
        ml=0;
        p.style.transition="0s";
        }
    },1500)
},2000)