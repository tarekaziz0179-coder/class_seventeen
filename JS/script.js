
let clickbtn = document.getElementById("clickbtn")
let drakmode = document.getElementById("drakmode")
let lightmode = document.getElementById("lightmode")

clickbtn.addEventListener("click", ()=>{
    alert("Bhai R Tipis Na")
})

drakmode.addEventListener("click", ()=>{
    document.body.style.background="#000"
})

lightmode.addEventListener("click", ()=>{
    document.body.style.background="#ffff"
})