// const heading = document.getElementById("heading")

// console.log(heading)

// const headding2 = document.getElementsByClassName("heading2")
// console.log(headding2)

// const allheading = document.getElementsByTagName("h1")

// console.log(allheading)

// const qr1 = document.querySelector("#heading1")
// console.log(qr1)


// const qr2 = document.querySelector(".heading2")
// console.log(qr2)



// const qr3 = document.querySelectorAll("h1")
// console.log(qr3)


// const box = document.getElementById("box")  

// box.innerHTML = "this text"
// box.innerText = "ka ho "
// box.textContent = "kuch nai"

// console.log(box.innerText)
// console.log(box.innerText)
// console.log(box.textContent)

// box.innerHTML = "<li> Apple</li>"
// // box.innerText = "<li> Apple</li>"
// box.textContent = "<li> Apple</li>"

// const b = document.getElementById("box")

// b.style.backgroundColor = "red"
// b.style.border = "2px solid red"

// const bId = b.getAttribute("id")

// console.log(bId)

// b.setAttribute("class","dabba")
// b.setAttribute("style","color: whit")


// how to inshert a element 

const div = document.getElementById("box")

const pTag = document.createElement("p")

pTag.innerText = "Hello from js"

div.appendChild(pTag)
