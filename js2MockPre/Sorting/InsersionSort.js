//Insersion sort

const ans = [9, 1, 7, 2, -10, 0, -22]
console.log(ans)
for (let i = 0; i < ans.length - 1; i++) {
    for (let j = i + 1; j >= 0; j--) {
        let isSwap = false

        if (ans[j] < ans[j - 1]) {
            let isSwap = true

            let temp = ans[j]
            ans[j] = ans[j - 1]
            ans[j - 1] = temp
        }
        if (isSwap == false) {
            break
        }
    }
}
console.log(ans)