function wait (ms)
{
    return new Promise(resolve => setTimeout( resolve, ms))
}

async function selectionSort() {
    let allbar = document.querySelectorAll(".bar")
    for (let i = 0; i < arr.length; i++) {
        let min = i;
         allbar[i].style.backgroundColor = "red";
       
        
        for (let j = i; j < arr.length; j++) {
            allbar[j].style.backgroundColor = "blue";
               
            if (arr[j] < arr[min]) {
                allbar[min].style.backgroundColor = "blue";
                min = j;
                allbar[min].style.backgroundColor = "purple";
                
            }
             allbar[min].style.backgroundColor = "blue";
        }
        let temp = arr[i];
        arr[i] = arr[min]
        arr[min] = temp
        allbar[i].style.height = arr[i] * 3 + "px";
        allbar[min].style.height = arr[min] * 3 + "px";
        allbar[i].style.backgroundColor = "green";

       
        await wait(1000)

    }
    console.log(arr)
}
let selection = document.getElementById("selestionsort")

selection.addEventListener("click" , selectionSort)