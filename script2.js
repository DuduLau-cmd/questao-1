

function resultado(){
    let input = parseFloat(document.getElementById("celcio").value)
    let resultado = input *1.8 + 32;
    
    
    document.getElementById("fahreinheit").value = resultado
}
