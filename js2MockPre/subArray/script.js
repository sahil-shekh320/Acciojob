let arr = [1,2,3,4,5]
let ans = []
for(let i=0;i<arr.length;i++)
{
    let temp = []
    for(let j=i;j<arr.length;j++)
    {
        temp.push(arr[j])
        ans.push([...temp])
    }

}
console.log(ans)




//53 Maximumm Subarray

let max = -Infinity
for(let i=0;i<arr.length;i++)
{
    let sum =0
    for(let j=i;j<arr.length;j++)
    {
        sum += arr[j]
        max = Math.max(sum , max)
    }
}
console.log(max)


//Kadanes algo

let maxx = -Infinity
let sum = 0
for(let item of arr)
{
    sum +=item
    maxx = Math.max(maxx,sum)

    if(sum<0)
    {
        sum = 0
    }
}
console.log(maxx)


//560 Subarray Sum equale to K
let count = 0
let k = 5
for(let i=0;i<arr.length;i++)
{
    let sum  = 0
    for(let j=i;j<arr.length;j++)
    {
        sum +=arr[j]
        if(sum ==k)
        {
            count++
        }
    }
}
console.log(count)



//1448 count Number of nice subarray


let str = "abcd"

for(let i=0;i<str.length;i++)
{
    let a = ""
    for(let j=i;j<str.length;j++)
    {
        a+=j
    }
}