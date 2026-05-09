let userName = prompt("Ingrese el su nombre: ")
let userAge = prompt("Ingrese su edad: ")

if (isNaN(userAge)){
    alert("ERROR: Ingrese solo numeros")
}

else{
    if (userAge < 18){
        alert(`Hola ${userName}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`)
    }
    else {
        alert(`Hola ${userName}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
    }
}