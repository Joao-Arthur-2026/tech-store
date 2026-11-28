
# Tech Store

> Tecnologia para o seu dia a dia.

## 1. Identificação

- **Aluno:** João Arthur do Nascimento Queiroz Silva
- **Instituição:** Instituto Federal do Piauí (IFPI)
- **Curso:** Técnico em Desenvolvimento de Sistemas
- **Disciplina:** Programação para a Web Front-End
- **Professor:** Ely Miranda
- **Tema:** 01 — Loja virtual simplificada
- **Ano:** 2026

## 2. Descrição do projeto

A Tech Store é uma loja virtual fictícia desenvolvida
como trabalho final da disciplina de Programação para
a Web Front-End.

O projeto tem como objetivo apresentar produtos da
área de tecnologia e disponibilizar ferramentas
interativas que auxiliam os usuários na simulação
e no planejamento de suas compras.

A aplicação possui um catálogo com dez produtos,
uma tabela de formas de pagamento e simuladores
de compras, descontos, frete, parcelamento e
planejamento financeiro.

O site possui uma interface responsiva, com tema
escuro padrão, tons de azul e a possibilidade de
alternar para o tema claro.

## 3. Acesse o projeto

A aplicação será disponibilizada através do GitHub Pages.

**Link:** [Inserir link da aplicação após a publicação]

## 4. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Visual Studio Code
- Live Server
- GitHub
- GitHub Pages

O projeto foi desenvolvido utilizando HTML, CSS
e JavaScript puros, sem a necessidade de frameworks,
banco de dados ou APIs externas.

## 5. Catálogo de produtos

| Produto | Preço |
|---|---:|
| Headphone Bluetooth | R$ 149,90 |
| Mouse sem fio | R$ 79,90 |
| Teclado mecânico | R$ 199,90 |
| Webcam Full HD | R$ 179,90 |
| Smartwatch | R$ 249,90 |
| Caixa de som Bluetooth | R$ 129,90 |
| Smartphone 128 GB | R$ 1.299,90 |
| SSD externo 500 GB | R$ 299,90 |
| Power bank 10.000 mAh | R$ 119,90 |
| Controle sem fio | R$ 189,90 |

## 6. Funcionalidades implementadas

### Funcionalidades obrigatórias

#### 1. Cálculo do subtotal

Calcula o valor da compra multiplicando o preço
unitário do produto pela quantidade informada.

#### 2. Desconto por quantidade

Aplica descontos de acordo com a quantidade
de produtos informada:

- 1 ou 2 unidades: sem desconto.
- 3 ou 4 unidades: 5% de desconto.
- 5 ou mais unidades: 10% de desconto.

#### 3. Verificação de frete grátis

Verifica se o usuário possui direito ao benefício
de frete grátis.

O benefício é disponibilizado para compras com
subtotal igual ou superior a R$ 200,00 ou mediante
a utilização do cupom FRETE, desde que a entrega
não seja expressa.

#### 4. Simulação de formas de pagamento

Calcula o valor final da compra de acordo com
a forma de pagamento selecionada:

- Pix: 5% de desconto.
- Débito: sem alteração no valor.
- Crédito: 3% de acréscimo.

#### 5. Simulação de parcelamento

Apresenta opções de parcelamento de 1 a 12 vezes,
utilizando a estrutura de repetição for.

Os valores apresentados são aproximados e não
possuem juros adicionais sobre o valor informado.

#### 6. Planejamento de compra

Calcula quantos meses serão necessários para
economizar o valor de um produto, utilizando
a estrutura de repetição while.

Também apresenta o total economizado e o valor
restante após a compra.

### Funcionalidades adicionais

- Saudação personalizada com o nome do usuário.
- Alternância entre os temas claro e escuro.
- Exibição e ocultação do catálogo de produtos.
- Limpeza geral dos simuladores.
- Alteração das cores dos resultados através
  do JavaScript.

### Melhorias complementares

- Catálogo ampliado para dez produtos.
- Preenchimento automático do preço do produto.
- Seleção automática do produto ao clicar em
  "Simular compra" no catálogo.
- Botões individuais de limpeza dos simuladores.
- Validação dos dados informados pelo usuário.
- Mensagens de erro, sucesso e aviso.
- Limite de repetições no planejamento de compra.
- Layout responsivo para diferentes tamanhos de tela.
- Textos alternativos nas imagens.
- Indicadores visuais de foco nos campos e botões.

## 7. Estrutura do projeto

```text
tech-store/
│
├── index.html
├── estilos.css
├── scripts.js
├── README.md
│
└── imagens/
    ├── headphone.jpg
    ├── mouse.jpg
    ├── teclado.jpg
    ├── webcam.jpg
    ├── smartwatch.jpg
    ├── caixa-de-som.jpg
    ├── smartphone.jpg
    ├── ssd.jpg
    ├── powerbank.jpg
    └── controle.jpg
```

### Organização dos arquivos

- **index.html:** estrutura e conteúdo da aplicação.
- **estilos.css:** aparência, cores, temas e responsividade.
- **scripts.js:** funcionalidades, cálculos e interatividade.
- **README.md:** documentação do projeto.
- **imagens:** fotografias dos produtos do catálogo.

## 8. Utilização de inteligência artificial

### Ferramenta utilizada

- ChatGPT — OpenAI.

### Situações em que a IA auxiliou

1. Planejamento do projeto e organização das
   funcionalidades exigidas no trabalho final.

2. Desenvolvimento da estrutura HTML, utilizando
   elementos semânticos, catálogo de produtos,
   tabelas e campos de entrada.

3. Desenvolvimento do CSS, incluindo a identidade
   visual em tons de azul e grafite, os temas
   claro e escuro e a responsividade.

4. Desenvolvimento do JavaScript, incluindo cálculos,
   estruturas de decisão, estruturas de repetição,
   manipulação do DOM e validação dos campos.

5. Orientação para a seleção e organização das
   imagens dos produtos.

6. Elaboração da documentação e dos procedimentos
   de testes da aplicação.

### Adaptações das soluções sugeridas pela IA

A proposta inicial da inteligência artificial
apresentava um catálogo com seis produtos.

Após a análise da proposta e a solicitação do aluno,
o catálogo foi ampliado para dez produtos.

A identidade visual também foi adaptada para utilizar
tons de azul e grafite, seguindo a preferência do
aluno e a referência visual apresentada pelo professor.

Outra adaptação foi a organização das funcionalidades
de subtotal, desconto por quantidade e frete grátis
em um único simulador, tornando a utilização da
aplicação mais prática.

As imagens foram selecionadas e adicionadas
manualmente à pasta do projeto.

## 9. Principais conhecimentos trabalhados

Durante o desenvolvimento do projeto, foram
trabalhados os seguintes conhecimentos:

### HTML

- Estrutura básica de uma página web.
- Utilização de elementos semânticos.
- Criação de links e inserção de imagens.
- Construção de tabelas.
- Utilização de campos, labels e botões.
- Identificação de elementos com classes e IDs.
- Vinculação de arquivos externos.

### CSS

- Seletores de elementos, classes e IDs.
- Variáveis de cores e espaçamentos.
- Margens, preenchimentos e bordas.
- Flexbox e Grid.
- Efeitos de hover.
- Personalização de tabelas.
- Desenvolvimento de temas claro e escuro.
- Responsividade através de media queries.

### JavaScript

- Declaração de variáveis.
- Operações aritméticas.
- Conversão e validação de dados.
- Estruturas if, else if e else.
- Estrutura de seleção switch.
- Operadores lógicos AND, OR e NOT.
- Estruturas de repetição for e while.
- Funções nomeadas e anônimas.
- Manipulação do DOM.
- Utilização de getElementById e addEventListener.
- Leitura de campos através de value.
- Exibição de resultados através de innerText.
- Manipulação de classes CSS através do JavaScript.

### Organização e publicação

- Separação dos arquivos HTML, CSS e JavaScript.
- Organização de imagens em pastas.
- Documentação de projetos com Markdown.
- Testes de funcionalidades de uma aplicação.
- Publicação de páginas web através do GitHub Pages.

## 10. Como executar o projeto localmente

1. Baixe os arquivos do repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o arquivo index.html no navegador.

Também é possível utilizar a extensão Live Server
do Visual Studio Code para executar a aplicação.

Não é necessária a instalação de dependências.

## 11. Créditos das imagens

As imagens são utilizadas exclusivamente para
ilustrar os produtos do catálogo.

Fontes:

- ChatGPT — OpenAI

## 12. Aviso

Este projeto possui finalidade exclusivamente
acadêmica e educacional.

Os produtos, preços, descontos e condições de
pagamento apresentados são fictícios.

A Tech Store não realiza vendas, pagamentos
ou transações comerciais reais.

---

**Tech Store — João Arthur | IFPI | 2026**
