# Arquivo Animus — Página Temática Assassin's Creed

Página web responsiva desenvolvida como avaliação prática da Unidade Curricular **Programação de Aplicativos** (Curso Técnico em Desenvolvimento de Sistemas — SENAI SC).

## Sobre o Projeto
A página apresenta informações sobre o universo da franquia **Assassin's Creed**, seus principais personagens e conta com uma **Calculadora de Sincronização do Animus** feita em JavaScript puro, com validação de dados e tratamento de exceções (`try / catch`).

## Estrutura de Pastas
- `index.html`: Estrutura semântica da página e formulário.
- `css/style.css`: Estilização temática e layout responsivo para desktop e mobile.
- `js/script.js`: Validação do formulário, tratamento de erros e cálculo de sincronização.
- `img/`: Imagens utilizadas nas seções.

## Registro de Testes do Formulário

| Caso de Teste | Entrada Informada | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- |
| **CT01 — Campos vazios** | Todos os campos em branco | Exibir mensagem de erro orientando o preenchimento do nome | Aprovado |
| **CT02 — Memórias fora do limite** | Nome: `Desmond`, Época: `Renascimento`, Memórias: `15`, Horas: `10` | Recusar envio informando que o limite é de 1 a 12 memórias | Aprovado |
| **CT03 — Valor negativo/zero em horas** | Nome: `Desmond`, Época: `Cruzadas`, Memórias: `6`, Horas: `0` | Recusar envio exigindo tempo maior que 0 | Aprovado |
| **CT04 — Dados válidos** | Nome: `Desmond`, Época: `Renascimento`, Memórias: `9`, Horas: `18` | Exibir taxa de 75.0%, média de 2.0h/memória e patente *Assassino Veterano* | Aprovado |

## Origem das Imagens e Declaração Ética
- **Imagens:** *(Preencha aqui com os links exatos de onde você salvou as 4 imagens da pasta `img/`: `img/animus-banner.jpg`, `img/altair.jpg`, `img/ezio.jpg` e `img/connor.jpg`)*.
- **Declaração de Uso de Ferramentas:** A estrutura base de código e a organização da documentação contaram com o apoio de ferramenta de Inteligência Artificial (Gemini) para revisão de boas práticas de semântica HTML, responsividade CSS e tratamento de exceções em JavaScript, sendo adaptadas e testadas pelo estudante.