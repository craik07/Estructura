function mostrarComida() {
    let country = document.getElementById("countrySelect").value;
    let resultado = document.getElementById("result");


    if (country === "Guatemala") {
        resultado.innerHTML = "Guatemala's typical food are: Tamales";
    }

    else if (country === "El Salvador") {
       resultado.innerHTML = "El Salvador's typical food are: Pupusas";
    
    }
    else if (country === "Honduras") {
        resultado.innerHTML = "Honduras's typical food are: Las Baleadas";
    }

    else if (country === "Nicaragua") {
        resultado.innerHTML = "Nicaragua's typical food are: Sopa de Mondongo"

    }
    else if (country === "Costa Rica") {
        resultado.innerHTML = "Costa Rica's typical food are: Gallo Pinto";
    }
    else {
        resultado.innerHTML = "That country isn't on the list";
    }
}