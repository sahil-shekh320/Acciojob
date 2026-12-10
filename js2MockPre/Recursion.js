//Print numbers from 1 to N using recursion.

function printNumbers(n) {
    if(n==0)
    {
        return 
    }
    console.log(n)
    printNumbers(n-1)
}

function printNumbers(n) {
  function helping(n,i)
  {
    console.log(i)
    if(i==n)
    {
        return 
    }
    helping(n,i+1)
  }
  helping(n,1)
}
// printNumbers(5);

//Sum of n naturale numbers

function sumOfNumbers(n) {
    // Your code
    function helpping(n,sum)
    {
        if(n==0)
        {
            return sum
        }
        sum=n+sum
       return helpping(n-1,sum) 
    }
    return helpping(n,0)
        
}

console.log(sumOfNumbers(5));

/**
 * Question 4 – Factorial of a Number
Level 1 · Easy
Write a recursive function to calculate the factorial of a number.

Example:
Input: 5

Output: 120
 */


function factorial(n) {
    // Your code
    function helpping(n,fac)
    {
        if(n==0)
        {
            return fac
        }
        fac = fac*n 
        return helpping(n-1,fac)
    }
    return helpping(n,1)
}

// console.log(factorial(5));


/**
 * Question 5 – Factorial Without Helper Function
Level 1 · Intermediate
Write the same factorial function, but this time:

Conditions:
1. Don't create a helper function.
2. Don't use an accumulator variable.
3. Use recursion.
4. Return the factorial.
 */

function factorial(n) {
    // Your code
    if(n==0)
    {
        return 1
    }
    return n*factorial(n-1)

}

// console.log(factorial(5));

/**
 * Question 6: Calculate the power of a number (Xⁿ).
 */

function power(x, n) {
    // Write your base case
    if(n==0)
    {
        return 1
    }
    // Write your recursive return
    return x*power(x,n-1)
}
console.log(power(2, 4));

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