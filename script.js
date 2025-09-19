let inputVar = document.querySelector('.barra_pesquisa');
let resultadoH1 = document.querySelector('.input_resultado');
let resultadoErro = document.querySelector('.input_resultado_erro');

inputVar.addEventListener('change', () => {
    let inputValue = inputVar.value;
    let array = ['<', '<>', '>'];

    let i = 0;
    let alertDisparado = false;
    while (i < array.length && !alertDisparado) {
        if (inputValue.includes(array[i])) {
            resultadoErro.textContent = `Caractere ${array[i]} não permitido `;
            alertDisparado = true;
            return;
        }
        i++;
    }
    resultadoH1.innerHTML = `${inputVar.value}`;
});
