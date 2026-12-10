// Binary Search

// Binary Searching repeatedly divides a sorted array into two halves
// it works on soreted arrays

// O(log n)

let arr = [1,2,3,4,5,6,7]

let target = 5
let low = 0 
let high = arr.length-1

while(low<=high)
{
    let mid = Math.floor((low+high)/2)

    if(arr[mid] == target)
    {
        console.log("Found at index",mid)
        break
    }
    else if(arr[mid]<target)
    {
        low = mid+1
    }
    else{
        high = mid-1
    }
}





//Sorting
// let arr = [5,4,3,4,32,323,5,0,4,3]

// arr.sort((a,b)=>{
//     return a-b
// })









