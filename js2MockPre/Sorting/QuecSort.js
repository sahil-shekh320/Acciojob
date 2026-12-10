
function quicckSort(arr)
{
    if(arr.length ===0 || arr.length ===1)
    {
        return arr
    }

    let pivot = arr[arr.length-1]

    let left = []
    let right = []

    for(i=0;i<arr.length-1;i++)
    {
        if(arr[i]<pivot)
        {
            left.push(arr[i])
        }
        else{
            right.push(arr[i])
        }
    }

    let sortedLeft = quicckSort(left)
    let sortedRight = quicckSort(right)

    return [...sortedLeft,pivot,...sortedRight]
}

console.log(quicckSort([9,1,8,2,7,3]))

