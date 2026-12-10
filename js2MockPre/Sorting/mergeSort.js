//merge two sorted array
// let a1 = [1,4,7,99,101,999]
// let a2 = [2,3,5,6,7,8]

function mergeArray(a1, a2) {
    let ans = []
    let i = 0
    let j = 0;

    while (i < a1.length && j < a2.length) {
        if (a1[i] < a2[j]) {
            ans.push(a1[i])
            i++
        }
        else {
            ans.push(a2[j])
            j++
        }
    }
    while (i < a1.length) {
        ans.push(a1[i])
        i++
    }

    while (j < a2.length) {
        ans.push(a2[j])
        j++
    }
    return ans
}


function mergsort(arr)
{
    if(arr.length==0||arr.length===1)
    {
        return arr
    }

    let mid = Math.floor(arr.length/2)-1

    let sortedleft = mergsort(arr.slice(0,mid+1))
    let sortedRight = mergsort(arr.slice(mid+1))

    return mergeArray(sortedleft,sortedRight)
}
console.log(mergsort([1,4,7,99,101,999,3,2,3]))