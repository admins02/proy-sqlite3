const prompt = require("prompt-sync")();

const link = "http://127.0.0.1:3000/";

async function postApi (){
    let nombre = prompt("Ingrese un nombre: ")
    let response = await fetch(link,{ 
        method: 'POST',
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre
        })
                
    })

    let data = await response.json()
    console.log(data)
}
async function getApi(){
    const response = await fetch(link);
    const data = await response.json();
    console.log(data);
}

async function menu() {
    while(true){
        console.clear()
        console.log(`
        1. Obtener usuarios.
        2. Agregar usuarios.
        3. Salir.    
        `)
        let opt = prompt("Ingresa una Opcion: ")
        if(opt == 1){
            await getApi();
            prompt("Presiona Enter para continuar")
        }else if(opt == 2){
            await postApi();
            prompt("Presiona Enter para continuar")
        }else if(opt == 3){
            break;
        }
    }
}
menu()