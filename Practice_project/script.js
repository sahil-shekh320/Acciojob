console.log(Math.floor(Math.random()*101))


let arr = []

function newArray()
{
    arr = []

    let mainbody  = document.getElementById("mainbar")
    mainbody.innerHTML = "";

    for(let i=0;i<50;i++)
    {
        arr.push(Math.floor(Math.random()*101))
        
        let bar = document.createElement("div")
        bar.classList.add("bar")
        bar.style.height = arr[i]*3+"px";
        mainbody.appendChild(bar);

    }
    

}
newArray()

let newarr = document.getElementById("newarray");
newarr.addEventListener("click" , newArray)




