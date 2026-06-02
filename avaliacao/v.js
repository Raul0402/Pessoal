import promptSync from 'prompt-sync'
const prompt = promptSync()

// nome
const nomeCliente = prompt("Digite o nome do cliente: ")

// cardapio
const categorias = ["Pão", "Recheio", "Molho"]
const cardapio = [
    ["Francês (R$ 1,50)", "Integral (R$ 2,00)", "Ciabatta (R$ 2,50)"],
    ["Frango (R$ 5,00)", "Carne (R$ 7,00)", "Vegetaiano (R$ 4,00)"],
    ["Maionese (R$ 0.50)", "Barbecue (R$ 1,00)", "Mostarda (R$ 0.80)"]
]

const precos = [
     [1.50, 2.00, 2.50], 
    [5.00, 7.00, 4.00], 
    [0.50, 1.00, 0.80]
]

let escolhasCliente = []
let precoTotal

for(let i=0; i<categorias.length; i++){
    let escolhas = parseInt(prompt(`Tipo de ${categorias[i]}:
        1- ${cardapio[i][0]}
        2- ${cardapio[i][1]}
        3- ${cardapio[i][2]}
        Sua opção: `))
}
