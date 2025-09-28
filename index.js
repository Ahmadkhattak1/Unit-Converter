/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const inputEl = document.getElementById("user-input")
const convertBtn = document.getElementById("convert-btn")
const lengthDiv = document.getElementById("meters-feet")
const volumeDiv = document.getElementById("liters-gallons")
const massDiv = document.getElementById("kilograms-pounds")

function convert(value){
    
    lengthDiv.innerHTML = `<p class="sub-heading">Length (Meter/Feet)</p>`
    volumeDiv.innerHTML = `<p class="sub-heading">Volume (Liters/Gallons) </p>`
    massDiv.innerHTML = `<p class="sub-heading">Mass (Kilograms/Pounds)</p>`
    
    
    const feet = value*3.281
    const meter = value/3.281
    
    const gallon = value*0.264
    const liter = value/0.264
    
    const pound = value*2.204
    const kilogram = value/2.204

    
    // insert the values
    lengthDiv.innerHTML += `<p class="calculations">${value} meters = ${feet.toFixed(3)} feet | ${value} feet = ${meter.toFixed(3)} meters</p>`
    
    volumeDiv.innerHTML += `<p class="calculations">${value} liters = ${liter.toFixed(3)} liters | ${value} gallons = ${gallon.toFixed(3)} gallons</p>`
    
    
    massDiv.innerHTML += `<p class="calculations">${value} kilos = ${kilogram.toFixed(3)} pounds | ${value} pounds = ${pound.toFixed(3)} pounds</p>`
}
convertBtn.addEventListener("click", function() {
    convert(inputEl.value)
})