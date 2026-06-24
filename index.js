let elnum1 = document.getElementById("el-num1")
let elnum2 = document.getElementById("el-num2")
let homecount = 0
let guestcount = 0

function homeadd1() {
    homecount += 1
    elnum1.textContent = homecount
}

function homeadd2() {
    homecount += 2
    elnum1.textContent = homecount
}

function homeadd3() {
    homecount += 3
    elnum1.textContent = homecount
}

function guestadd1() {
    guestcount += 1
    elnum2.textContent = guestcount
}

function guestadd2() {
    guestcount += 2
    elnum2.textContent = guestcount
}
function guestadd3() {
    guestcount += 3
    elnum2.textContent = guestcount
}