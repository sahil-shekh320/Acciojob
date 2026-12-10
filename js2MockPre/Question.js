/**
 * Question 7 – Fibonacci Number
Level 2 · Intermediate
Now let's move to a slightly different recursion pattern.

Write a recursive function to find the Nth Fibonacci number.

Fibonacci sequence:
0, 1, 1, 2, 3, 5, 8, 13, 21...


Each number is the sum of the previous two numbers.

Mathematically:
\[
fib(n) = fib(n-1) + fib(n-2)
\]
 */

//usiing loop

let a = 0
let b =1
for(let i=1;i<=6;i++)
{
    console.log(a)
    let c = a+b
    a = b
    b = c
}


function fibonacci(n) {
    // Your code
   if(n<=1)
   {
    return 
   }

   return fibonacci(n-1)+fibonacci(n-2)
}

console.log(fibonacci(6));



//Subsequence

let arr = [1,2,3]

for(let i=0;i<arr.length;i++)
{
    for(let j=i;j<arr.length;j++)
    {
        let ans = []
        for(let k=i;k<=j;k++)
        {
            ans.push(arr[k])
        }
        console.log(ans)
    }
}


//Subsequence using recursion

function sub(arr)
{

}