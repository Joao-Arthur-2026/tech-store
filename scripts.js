/* ==================================================
   TECH STORE
   Projeto final de Programação Web Front-End
   Aluno: João Arthur
   ================================================== */


/* ==================================================
   1. FUNÇÕES AUXILIARES
   ================================================== */

// Facilita a busca de elementos pelo ID.

function getById(id) {
    return document.getElementById(id);
}


// Formata um número como moeda brasileira.

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// Verifica se um campo contém um número positivo válido.


function numeroValido(campo) {

    let texto = getById(campo).value;
    let numero = Number(texto);

    if (texto.trim() == "" ||
        isNaN(numero) ||
        !Number.isFinite(numero) ||
        numero < 0.01 ||
        numero > 100000000 ||
        Math.abs(numero * 100 -
            Math.round(numero * 100)) > 0.00001) {

        return false;

    } else {

        return true;
    }
}


// Exibe uma mensagem e altera a cor do resultado.

function exibirResultado(id, mensagem, tipo) {

    let resultado = getById(id);

    resultado.innerText = mensagem;

    resultado.classList.remove("sucesso", "erro", "aviso");

    if (tipo == "sucesso") {

        resultado.classList.add("sucesso");

    } else if (tipo == "erro") {

        resultado.classList.add("erro");

    } else if (tipo == "aviso") {

        resultado.classList.add("aviso");
    }
}


// Restaura a aparência inicial de um resultado.

function limparResultado(id) {

    let resultado = getById(id);

    resultado.innerText = "Aguardando simulação.";

    resultado.classList.remove("sucesso", "erro", "aviso");
}


/* ==================================================
   2. SAUDAÇÃO PERSONALIZADA
   ================================================== */

function personalizarSaudacao() {

    let nome = getById("nomeUsuario").value.trim();

    if (nome == "") {

        getById("saudacao").innerText =
            "Bem-vindo à Tech Store!";

    } else {

        getById("saudacao").innerText =
            "Olá, " + nome + "! Bem-vindo à Tech Store!";
    }
}

getById("btnSaudacao").addEventListener(
    "click", personalizarSaudacao
);


/* ==================================================
   3. ALTERNÂNCIA DE TEMA
   ================================================== */

function alterarTema() {

    let corpo = document.body;
    let botao = getById("btnTema");

    if (corpo.classList.contains("tema-escuro")) {

        corpo.classList.remove("tema-escuro");

        botao.innerText = "Tema escuro";

    } else {

        corpo.classList.add("tema-escuro");

        botao.innerText = "Tema claro";
    }
}

getById("btnTema").addEventListener("click", alterarTema);


/* ==================================================
   4. EXIBIR OU OCULTAR O CATÁLOGO
   ================================================== */

function alterarCatalogo() {

    let catalogo = getById("catalogo");
    let botao = getById("btnCatalogo");

    if (catalogo.hidden == true) {

        catalogo.hidden = false;

        botao.innerText = "Ocultar catálogo";

        botao.setAttribute("aria-expanded", "true");

    } else {

        catalogo.hidden = true;

        botao.innerText = "Exibir catálogo";

        botao.setAttribute("aria-expanded", "false");
    }
}

getById("btnCatalogo").addEventListener(
    "click", alterarCatalogo
);


/* ==================================================
   5. PREENCHIMENTO AUTOMÁTICO DO PREÇO
   ================================================== */

// Quando um produto é selecionado, seu preço
// é preenchido automaticamente no simulador.

function preencherPreco() {

    let preco = getById("produtoCompra").value;

    getById("precoUnitario").value = preco;

    limparResultado("resultadoCompra");
}

getById("produtoCompra").addEventListener(
    "change", preencherPreco
);


/* ==================================================
   6. BOTÕES DOS CARTÕES DE PRODUTOS
   ================================================== */

// Busca todos os links "Simular compra".

let linksProdutos = document.querySelectorAll(
    ".link-simulador"
);


// Cada link corresponde a um produto do catálogo.

for (let i = 0; i < linksProdutos.length; i++) {

    linksProdutos[i].addEventListener("click", function () {

        // A primeira opção do select é vazia.
        // Por isso, utilizamos i + 1.

        getById("produtoCompra").selectedIndex = i + 1;

        preencherPreco();

        getById("quantidade").value = 1;

        getById("cupom").value = "";

        getById("tipoEntrega").value = "normal";
    });
}


/* ==================================================
   7. SIMULADOR DE COMPRA

   Funcionalidades:
   - Calcular subtotal.
   - Aplicar desconto por quantidade.
   - Verificar benefício de frete grátis.
   ================================================== */

function calcularCompra() {

    let preco = Number(getById("precoUnitario").value);

    let quantidade = Number(getById("quantidade").value);

    let cupom = getById("cupom").value.trim().toUpperCase();

    let entrega = getById("tipoEntrega").value;


    // Validação do preço.

    if (!numeroValido("precoUnitario")) {

        exibirResultado(
            "resultadoCompra",
            "Informe um preço unitário válido e maior que zero.",
            "erro"
        );

        return;
    }


    // Validação da quantidade.

    if (!numeroValido("quantidade") ||
        quantidade != parseInt(quantidade) ||
        quantidade > 10000) {

        exibirResultado(
            "resultadoCompra",
            "Informe uma quantidade inteira entre 1 e 10.000.",
            "erro"
        );

        return;
    }


    // Validação do tipo de entrega.

    if (entrega != "normal" && entrega != "expressa") {

        exibirResultado(
            "resultadoCompra",
            "Selecione um tipo de entrega válido.",
            "erro"
        );

        return;
    }


    // Trabalha com centavos para evitar erros
    // de arredondamento nos valores monetários.

    let subtotalCentavos = Math.round(preco * 100) * quantidade;

    let percentualDesconto;


    // Desconto por quantidade.

    if (quantidade >= 5) {

        percentualDesconto = 10;

    } else if (quantidade >= 3) {

        percentualDesconto = 5;

    } else {

        percentualDesconto = 0;
    }


    // Cálculo do desconto e do total.

    let descontoCentavos = Math.round(
        subtotalCentavos * percentualDesconto / 100
    );

    let totalCentavos = subtotalCentavos - descontoCentavos;

    let subtotal = subtotalCentavos / 100;

    let desconto = descontoCentavos / 100;

    let total = totalCentavos / 100;


    // Verificação do benefício de frete grátis.

    let freteGratis;

    if ((subtotal >= 200 || cupom == "FRETE") &&
        !(entrega == "expressa")) {

        freteGratis = true;

    } else {

        freteGratis = false;
    }


    // Montagem da mensagem.

    let mensagem = "RESUMO DA COMPRA\n\n";

    mensagem += "Preço unitário: " +
        formatarMoeda(preco) + "\n";

    mensagem += "Quantidade: " + quantidade + "\n";

    mensagem += "Subtotal: " +
        formatarMoeda(subtotal) + "\n";

    mensagem += "Desconto: " +
        percentualDesconto + "%\n";

    mensagem += "Valor economizado: " +
        formatarMoeda(desconto) + "\n\n";

    mensagem += "Total dos produtos: " +
        formatarMoeda(total) + "\n\n";


    // Exibe a situação do frete.

    if (freteGratis == true) {

        mensagem += "Frete grátis disponível!";

        exibirResultado(
            "resultadoCompra", mensagem, "sucesso"
        );

    } else {

        mensagem += "Sem benefício de frete grátis.";

        exibirResultado(
            "resultadoCompra", mensagem, "aviso"
        );
    }
}

getById("btnCompra").addEventListener(
    "click", calcularCompra
);


/* ==================================================
   8. LIMPAR SIMULADOR DE COMPRA
   ================================================== */

function limparCompra() {

    getById("produtoCompra").value = "";

    getById("precoUnitario").value = "";

    getById("quantidade").value = "";

    getById("cupom").value = "";

    getById("tipoEntrega").value = "normal";

    limparResultado("resultadoCompra");
}

getById("btnLimparCompra").addEventListener(
    "click", limparCompra
);


/* ==================================================
   9. SIMULADOR DE FORMA DE PAGAMENTO

   Utilização da estrutura switch.
   ================================================== */

function calcularPagamento() {

    let valor = Number(getById("valorPagamento").value);

    let forma = getById("formaPagamento").value;


    // Validação do valor.

    if (!numeroValido("valorPagamento")) {

        exibirResultado(
            "resultadoPagamento",
            "Informe um valor de compra válido e maior que zero.",
            "erro"
        );

        return;
    }


    let valorCentavos = Math.round(valor * 100);

    let ajusteCentavos;

    let valorFinal;

    let descricao;

    let tipoResultado;


    // Verifica a forma de pagamento.

    switch (forma) {

        case "pix":

            ajusteCentavos = -Math.round(valorCentavos * 0.05);

            descricao = "Pix: desconto de 5%.";

            tipoResultado = "sucesso";

            break;


        case "debito":

            ajusteCentavos = 0;

            descricao = "Débito: sem alteração no valor.";

            tipoResultado = "sucesso";

            break;


        case "credito":

            ajusteCentavos = Math.round(valorCentavos * 0.03);

            descricao = "Crédito: acréscimo de 3%.";

            tipoResultado = "aviso";

            break;


        default:

            exibirResultado(
                "resultadoPagamento",
                "Selecione uma forma de pagamento válida.",
                "erro"
            );

            return;
    }


    valorFinal = (valorCentavos + ajusteCentavos) / 100;


    // Montagem do resultado.

    let mensagem = "FORMA DE PAGAMENTO\n\n";

    mensagem += descricao + "\n\n";

    mensagem += "Valor original: " +
        formatarMoeda(valorCentavos / 100) + "\n";

    mensagem += "Valor final: " +
        formatarMoeda(valorFinal);


    exibirResultado(
        "resultadoPagamento",
        mensagem,
        tipoResultado
    );
}

getById("btnPagamento").addEventListener(
    "click", calcularPagamento
);


/* ==================================================
   10. LIMPAR FORMA DE PAGAMENTO
   ================================================== */

function limparPagamento() {

    getById("valorPagamento").value = "";

    getById("formaPagamento").value = "";

    limparResultado("resultadoPagamento");
}

getById("btnLimparPagamento").addEventListener(
    "click", limparPagamento
);


/* ==================================================
   11. SIMULADOR DE PARCELAMENTO

   Utilização da estrutura de repetição for.
   ================================================== */

function calcularParcelamento() {

    let valor = Number(
        getById("valorParcelamento").value
    );


    // Validação do valor.

    if (!numeroValido("valorParcelamento")) {

        exibirResultado(
            "resultadoParcelamento",
            "Informe um valor válido e maior que zero.",
            "erro"
        );

        return;
    }


    let mensagem = "OPÇÕES DE PARCELAMENTO\n\n";

    mensagem += "Valor da compra: " +
        formatarMoeda(valor) + "\n\n";


    // Repete o cálculo de 1 até 12 parcelas.

    for (let parcelas = 1; parcelas <= 12; parcelas++) {

        let valorParcela = valor / parcelas;

        mensagem += parcelas + "x de " +
            formatarMoeda(valorParcela) + "\n";
    }


    mensagem += "\nSem juros adicionais.";

    mensagem += "\nValores aproximados por parcela.";


    exibirResultado(
        "resultadoParcelamento",
        mensagem,
        "sucesso"
    );
}

getById("btnParcelamento").addEventListener(
    "click", calcularParcelamento
);


/* ==================================================
   12. LIMPAR SIMULADOR DE PARCELAMENTO
   ================================================== */

function limparParcelamento() {

    getById("valorParcelamento").value = "";

    limparResultado("resultadoParcelamento");
}

getById("btnLimparParcelamento").addEventListener(
    "click", limparParcelamento
);


/* ==================================================
   13. PLANEJAMENTO DE COMPRA

   Utilização da estrutura de repetição while.
   ================================================== */

function calcularPlanejamento() {

    let valorProduto = Number(
        getById("valorProduto").value
    );

    let economiaMensal = Number(
        getById("economiaMensal").value
    );


    // Validação do valor do produto.

    if (!numeroValido("valorProduto")) {

        exibirResultado(
            "resultadoPlanejamento",
            "Informe um valor de produto válido e maior que zero.",
            "erro"
        );

        return;
    }


    // Validação da economia mensal.

    if (!numeroValido("economiaMensal")) {

        exibirResultado(
            "resultadoPlanejamento",
            "Informe uma economia mensal maior que zero.",
            "erro"
        );

        return;
    }


    // Conversão dos valores para centavos.

    let metaCentavos = Math.round(valorProduto * 100);

    let depositoCentavos = Math.round(economiaMensal * 100);


    // Impede depósitos menores que um centavo.

    if (metaCentavos < 1 || depositoCentavos < 1) {

        exibirResultado(
            "resultadoPlanejamento",
            "Os valores devem ser de pelo menos R$ 0,01.",
            "erro"
        );

        return;
    }


    let totalEconomizado = 0;

    let meses = 0;

    let limiteMeses = 600;


    // Repete os depósitos até alcançar a meta.

    while (totalEconomizado < metaCentavos &&
           meses < limiteMeses) {

        totalEconomizado += depositoCentavos;

        meses++;
    }


    // Impede simulações excessivamente longas.

    if (totalEconomizado < metaCentavos) {

        exibirResultado(
            "resultadoPlanejamento",
            "A meta ultrapassa o limite de 600 meses. " +
            "Aumente o valor da economia mensal.",
            "aviso"
        );

        return;
    }


    let sobra = (totalEconomizado - metaCentavos) / 100;


    // Montagem do resultado.

    let mensagem = "PLANEJAMENTO DE COMPRA\n\n";

    mensagem += "Valor do produto: " +
        formatarMoeda(valorProduto) + "\n";

    mensagem += "Economia mensal: " +
        formatarMoeda(economiaMensal) + "\n\n";

    mensagem += "Tempo necessário: " +
        meses + " mês(es).\n";

    mensagem += "Total economizado: " +
        formatarMoeda(totalEconomizado / 100) + "\n";

    mensagem += "Valor restante após a compra: " +
        formatarMoeda(sobra);


    exibirResultado(
        "resultadoPlanejamento",
        mensagem,
        "sucesso"
    );
}

getById("btnPlanejamento").addEventListener(
    "click", calcularPlanejamento
);


/* ==================================================
   14. LIMPAR PLANEJAMENTO DE COMPRA
   ================================================== */

function limparPlanejamento() {

    getById("valorProduto").value = "";

    getById("economiaMensal").value = "";

    limparResultado("resultadoPlanejamento");
}

getById("btnLimparPlanejamento").addEventListener(
    "click", limparPlanejamento
);


/* ==================================================
   15. LIMPEZA GERAL DOS SIMULADORES
   ================================================== */

function limparTudo() {

    limparCompra();

    limparPagamento();

    limparParcelamento();

    limparPlanejamento();
}

getById("btnLimparTudo").addEventListener(
    "click", limparTudo
);
