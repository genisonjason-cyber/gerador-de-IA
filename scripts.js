let botao = document.querySelector(".botao-gerar")

function gerarCodigo(){
   let texto = document.querySelector(".caixa-texto").value

   console.log(texto)

}
    

botao.addEventListener("click", gerarCodigo)

