
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}


async function bubbleSort() {

    let allbar = document.querySelectorAll(".bar")
    for (let i = 0; i < arr.length; i++) {

        for (let j = 0; j < arr.length - i - 1; j++) {
            allbar[j].style.backgroundColor = "black";
            allbar[j + 1].style.backgroundColor = "green";
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                allbar[j].style.height = arr[j] * 3 + "px";
                allbar[j + 1].style.height = arr[j + 1] * 3 + "px";
                await delay(500)
            }
        }
    }
    console.log(arr)
}

let bubble = document.getElementById("bubblesort")
bubble.addEventListener("click", bubbleSort)

