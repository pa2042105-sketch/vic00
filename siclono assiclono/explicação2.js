const {getCityFromZipcode,getStateFromZipcode} = require('utils-playground')

const teste = async function() {
    try {
        const cidade = await getCityFromZipcode('40800010');
        console.log(cidade); // Exemplo de saída: Salvador
    } catch (erro) {
        console.error('Erro ao buscar informações:', erro);
    }
}();