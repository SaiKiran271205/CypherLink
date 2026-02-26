let mode="encrypt"


function setMode(m){

mode=m


document.getElementById("title").innerText=

mode==="encrypt"

? "Encryption Tool"

: "Decryption Tool"



document.getElementById("actionBtn").innerText=

mode==="encrypt"

? "Encrypt"

: "Decrypt"

}



//////////////// Caesar Cipher //////////////////


function caesar(text,shift){

shift=parseInt(shift)


if(mode==="decrypt")

shift=-shift


let result=""


for(let i=0;i<text.length;i++){

let char=text[i]

let code=text.charCodeAt(i)


if(code>=65 && code<=90){

result+=String.fromCharCode((code-65+shift+26)%26+65)

}


else if(code>=97 && code<=122){

result+=String.fromCharCode((code-97+shift+26)%26+97)

}


else{

result+=char

}

}


return result

}



//////////////// RSA Cipher //////////////////


let e=17

let d=2753

let n=3233


function rsaEncrypt(text){

let result=""


for(let char of text){

result+=(char.charCodeAt(0)**e % n)+" "

}


return result.trim()

}



function rsaDecrypt(text){

let result=""


let parts=text.split(" ")


for(let num of parts){

result+=String.fromCharCode(num**d % n)

}


return result

}



//////////////// MAIN //////////////////


function process(){


let text=document.getElementById("input").value

let algo=document.getElementById("algorithm").value

let shift=document.getElementById("shift").value

let result=""


if(algo==="caesar"){

result=caesar(text,shift)

}


else{

if(mode==="encrypt")

result=rsaEncrypt(text)

else

result=rsaDecrypt(text)

}


document.getElementById("output").value=result

}