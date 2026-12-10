//Bubble sort ham j ko hamesha 0 se start krte hai or j or j+1 ko compare krte huye jate hai agr j bta hai j+1 se to swap kr dete hai 

// let arr = [99, 33, 0, 4, 7, -1]

// console.log(arr)
// for (let i = 0; i < arr.length; i++) {
//     let isArraySorted = true
//     for (let j = 0; j < arr.length - 1 ; j++) {
//         if (arr[j] > arr[j + 1]) {
//             let temp = arr[j]
//             arr[j] = arr[j + 1]
//             arr[j + 1] = temp
//             isArraySorted = false
//         }
//     }
//     if (isArraySorted) {
//         break
//     }
// }
// console.log(arr)


let arr = [99, 33, 0, 4, 7, -1]

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 ; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j]
            arr[j] = arr[j + 1]
            arr[j + 1] = temp
            isArraySorted = false
        }
    }
}
console.log(arr)