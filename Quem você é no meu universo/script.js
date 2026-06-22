const senhas = {
Mavi:"Mavi25",
Marília:"Marília05",
Nathalia:"Nathalia15",
Dudu:"Dudu01",
Xu:"Xu13"
}

const textos = {
Mavi:{
icone:"🪐",
texto:"Eu escolhi Saturno porque você é reservada, gosta dos seus momentos sozinha, mas quando alguém precisa você sempre escuta e aconselha."
},

Marília:{
icone:"💙",
texto:"Eu escolhi Vênus porque você ama muito os seus amigos e transforma amizade em um lugar seguro."
},

Nathalia:{
icone:"💜",
texto:"Eu escolhi Júpiter porque você é animada, carismática e consegue deixar qualquer lugar mais leve."
},

Dudu:{
icone:"🌈",
texto:"Eu escolhi Urano porque você é engraçada, colorida e também muito sensível."
},

Xu:{
icone:"🌊",
texto:"Eu escolhi Netuno porque você parece durão às vezes, mas sente muito mais do que demonstra e eu adoro a sua amizade."
}
}

let usuario=""

function mostrarSenha(){
let i=document.getElementById("senha")
i.type=i.type==="password"?"text":"password"
}

function entrar(){
let senha=document.getElementById("senha").value

usuario = Object.keys(senhas).find(x=>senhas[x]===senha)

if(!usuario){
alert("Senha incorreta ✨")
return
}

document.querySelector(".login").style.display="none"
document.querySelector(".universo").style.display="block"
document.getElementById("titulo").style.display="block"
}

document.querySelectorAll(".planeta").forEach(p=>{
p.onclick=()=>{
if(p.dataset.user!==usuario){
alert("Esse planeta não pertence a você ✨")
return
}
abrir()
}
})

function abrir(){
document.getElementById("icone").innerHTML=textos[usuario].icone
document.getElementById("nomeCard").innerHTML=usuario
document.getElementById("texto").innerHTML=textos[usuario].texto
document.getElementById("overlay").style.display="flex"
}

function fechar(){
document.getElementById("overlay").style.display="none"
}

function voltar(){
fechar()
document.querySelector(".universo").style.display="none"
document.getElementById("titulo").style.display="none"
document.querySelector(".login").style.display="flex"
}

/* ⭐ ESTRELAS */
const canvas=document.getElementById("stars")
const ctx=canvas.getContext("2d")

canvas.width=innerWidth
canvas.height=innerHeight

let stars=[]

for(let i=0;i<120;i++){
stars.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*2,
d:Math.random()*1
})
}

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height)
ctx.fillStyle="white"

stars.forEach(s=>{
ctx.beginPath()
ctx.arc(s.x,s.y,s.r,0,Math.PI*2)
ctx.fill()

s.y+=s.d
if(s.y>canvas.height) s.y=0
})

requestAnimationFrame(draw)
}

draw()

/* 🔍 ZOOM */
let zoom=1

window.addEventListener("wheel",(e)=>{
if(e.ctrlKey){
e.preventDefault()
zoom+=e.deltaY*-0.001
zoom=Math.min(Math.max(0.8,zoom),2)
document.body.style.transform=`scale(${zoom})`
document.body.style.transformOrigin="center"
}
},{passive:false})