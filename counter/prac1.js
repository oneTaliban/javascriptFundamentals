let count = 0
const increaseBtn = document.getElementById("Increase")
const decreaseBtn = document.getElementById("Decrease")
const resetBtn = document.getElementById("Reset")
const label = document.getElementById("countLabel")

increaseBtn.onclick = function(){
    count++
    label.textContent =  count
}

resetBtn.onclick = function(){
    count = 0
    label.textContent = count
}

decreaseBtn.onclick = function(){
    count--
    label.textContent = count
}