rollBtn = document.getElementById("Roll")
dice1 = document.getElementById("num1")
dice2 = document.getElementById("num2")
dice3 = document.getElementById("num3")

let max = 6
let min = 1
let randomNum

rollBtn.onclick = function(){
    randomNum1 = Math.floor(Math.random()*(max-min) + min)
    randomNum2 = Math.floor(Math.random()*(max-min) + min)
    randomNum3 = Math.floor(Math.random()*(max-min) + min)

    dice1.textContent = randomNum1
    dice2.textContent = randomNum2
    dice3.textContent = randomNum3
}
// console.log(randomNum)