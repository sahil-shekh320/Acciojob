//selection sort
// selection sort me pure array ka min element nikalte hai or i se swap kr dete hai or i ko age bda dete hai or j ko i se shuru krte hai 
console.log(arr)
for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i
    for (let j = i; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) {
            minIndex = j
        }
    }
    if (i != minIndex) {
        let temp = arr[minIndex]
        arr[minIndex] = arr[i]
        arr[i] = temp
    }
}

console.log(arr)