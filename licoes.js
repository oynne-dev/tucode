// Cada trilha tem um "capítulo" (livro) e exercícios.
// Em "escolha", a PRIMEIRA opção é a certa (o app embaralha na tela).
// Em "completar", "resposta" lista tudo o que vale como certo.
window.TRILHAS = [
  { id: "python", nome: "Python", sigla: "Py", cor: "#3572A5",
    livro: { titulo: "Mostrando coisas na tela", texto: "Em Python, print() mostra algo na tela. Texto vai entre aspas. Contas vão sem aspas, e o Python calcula pra você.", codigo: 'nome = "Ana"\nprint("Olá, " + nome)\nprint(2 + 3)' },
    exercicios: [
      { tipo: "escolha", pergunta: "O que aparece na tela?", codigo: "print(2 + 3)", opcoes: ["5", "2 + 3", "23"], explica: "Sem aspas, o Python faz a conta." },
      { tipo: "completar", pergunta: "Complete para mostrar Oi na tela.", codigo: '___("Oi")', resposta: ["print"], explica: "print() é a função que mostra coisas na tela." },
      { tipo: "escolha", pergunta: "Qual linha guarda o texto Ana na variável nome?", opcoes: ['nome = "Ana"', '"Ana" = nome', 'var nome = "Ana"'], explica: "O nome da variável fica à esquerda, e Python não usa var." }
    ] },
  { id: "javascript", nome: "JavaScript", sigla: "JS", cor: "#B58900", roda: "js",
    livro: { titulo: "A linguagem da web", texto: "console.log() mostra mensagens. Use const para um valor que não será reatribuído e let para um que vai mudar. Edite o código abaixo e rode.", codigo: 'const nome = "Ana";\nconsole.log("Olá, " + nome);\nconsole.log(2 + 3);' },
    exercicios: [
      { tipo: "escolha", pergunta: "O que aparece?", codigo: 'console.log("2" + 3);', opcoes: ["23", "5", "Um erro"], explica: "Texto + número vira texto, então os dois são grudados." },
      { tipo: "completar", pergunta: "Complete para mostrar Oi.", codigo: 'console.___("Oi");', resposta: ["log"], explica: "console.log() mostra a mensagem no console." },
      { tipo: "escolha", pergunta: "Qual cria um valor que não pode ser reatribuído?", opcoes: ["const x = 1;", "let x = 1;", "var x = 1;"], explica: "const não aceita uma nova atribuição." }
    ] },
  { id: "html", nome: "HTML", sigla: "<>", cor: "#D9480F", roda: "html", semCaixa: true,
    livro: { titulo: "O esqueleto das páginas", texto: "HTML usa tags para dizer o que é cada coisa: título, parágrafo, link. Quase toda tag abre e fecha.", codigo: '<h1>Meu site</h1>\n<p>Estou aprendendo HTML.</p>\n<a href="https://github.com">GitHub</a>' },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual tag cria o título principal?", opcoes: ["<h1>", "<p>", "<titulo>"], explica: "h1 é o título de maior nível." },
      { tipo: "completar", pergunta: "Complete a tag de parágrafo.", codigo: "<___>Um parágrafo</p>", resposta: ["p"], explica: "O parágrafo abre com <p> e fecha com </p>." },
      { tipo: "escolha", pergunta: "Qual atributo guarda o endereço de um link?", opcoes: ["href", "src", "link"], explica: "src é usado em imagens. Links usam href." }
    ] },
  { id: "css", nome: "CSS", sigla: "{ }", cor: "#7048E8", roda: "css", semCaixa: true,
    livro: { titulo: "Cores e estilo", texto: "CSS muda a aparência. Você escolhe um elemento e diz quais propriedades ele tem. Troque as cores e rode.", codigo: "h1 { color: teal; }\n.botao { background: orange; }" },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual propriedade muda a cor do texto?", opcoes: ["color", "text-color", "font-paint"], explica: "No CSS, a cor do texto é simplesmente color." },
      { tipo: "completar", pergunta: "Complete para pintar o fundo de preto.", codigo: "body { ___: black; }", resposta: ["background", "background-color"], explica: "background-color (ou background) define o fundo." },
      { tipo: "escolha", pergunta: "O que o seletor .botao escolhe?", opcoes: ['Elementos com class="botao"', 'O elemento com id="botao"', "A tag <botao>"], explica: "Ponto seleciona classe. # seleciona id." }
    ] },
  { id: "typescript", nome: "TypeScript", sigla: "TS", cor: "#1971C2",
    livro: { titulo: "JavaScript com tipos", texto: "TypeScript deixa você dizer o tipo de cada variável e avisa sobre erros antes de o programa rodar.", codigo: 'let idade: number = 15;\nlet nome: string = "Ana";' },
    exercicios: [
      { tipo: "escolha", pergunta: "O que significa : number?", opcoes: ["A variável aceita números", "O número é mostrado na tela", "Um texto vira número"], explica: "É a anotação de tipo." },
      { tipo: "completar", pergunta: "Complete o tipo de um texto.", codigo: 'let nome: ___ = "Ana";', resposta: ["string"], explica: "Textos são do tipo string." },
      { tipo: "escolha", pergunta: "O que acontece com esta linha?", codigo: 'let ativo: boolean = "sim";', opcoes: ["O TypeScript aponta um erro", "O texto vira true", "Ela é aceita sem aviso"], explica: "Um texto não cabe numa variável boolean." }
    ] },
  { id: "java", nome: "Java", sigla: "Jv", cor: "#B07219",
    livro: { titulo: "Classes e main", texto: "Em Java o código fica dentro de classes, e o programa começa pelo método main.", codigo: 'public class Ola {\n  public static void main(String[] args) {\n    System.out.println("Olá");\n  }\n}' },
    exercicios: [
      { tipo: "escolha", pergunta: "Por onde o programa começa a rodar?", opcoes: ["Pelo método main", "Pela primeira variável", "Pelo último método"], explica: "main é o ponto de entrada." },
      { tipo: "completar", pergunta: "Complete para mostrar Oi.", codigo: 'System.out.___("Oi");', resposta: ["println", "print"], explica: "println mostra e pula linha." },
      { tipo: "escolha", pergunta: "Qual cria um número inteiro?", opcoes: ["int x = 5;", "x = 5;", "integer x = 5;"], explica: "Java pede o tipo, e o inteiro básico é int." }
    ] },
  { id: "c", nome: "C", sigla: "C", cor: "#495057",
    livro: { titulo: "Perto da máquina", texto: "Em C você inclui bibliotecas, começa em main e termina cada instrução com ponto e vírgula.", codigo: '#include <stdio.h>\n\nint main(void) {\n  printf("Olá\\n");\n  return 0;\n}' },
    exercicios: [
      { tipo: "escolha", pergunta: "Para que serve #include <stdio.h>?", opcoes: ["Trazer funções como printf", "Criar a janela do programa", "Limpar a memória"], explica: "stdio.h traz a entrada e saída padrão." },
      { tipo: "completar", pergunta: "Complete para mostrar Oi.", codigo: '___("Oi\\n");', resposta: ["printf", "puts"], explica: "printf mostra texto formatado." },
      { tipo: "escolha", pergunta: "O que termina uma instrução em C?", opcoes: [";", ".", ":"], explica: "Ponto e vírgula encerra a instrução." }
    ] },
  { id: "cpp", nome: "C++", sigla: "C++", cor: "#C2255C",
    livro: { titulo: "Entrada e saída", texto: "C++ usa std::cout para mostrar e std::cin para ler o que a pessoa digita.", codigo: '#include <iostream>\n\nint main() {\n  std::cout << "Olá" << std::endl;\n}' },
    exercicios: [
      { tipo: "escolha", pergunta: "O que std::cout faz?", opcoes: ["Mostra dados na tela", "Lê do teclado", "Encerra o programa"], explica: "cout é a saída padrão." },
      { tipo: "completar", pergunta: "Complete para ler a idade do teclado.", codigo: "std::___ >> idade;", resposta: ["cin"], explica: "cin é a entrada padrão." },
      { tipo: "escolha", pergunta: "Qual biblioteca traz o cout?", opcoes: ["<iostream>", "<cout>", "<screen>"], explica: "iostream reúne a entrada e a saída." }
    ] },
  { id: "csharp", nome: "C#", sigla: "C#", cor: "#5F3DC4",
    livro: { titulo: "Olá, console", texto: "Em C#, Console.WriteLine() mostra uma linha. Muito usado em aplicativos e em jogos com Unity.", codigo: 'string nome = "Ana";\nConsole.WriteLine("Olá, " + nome);' },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual mostra texto no console?", opcoes: ["Console.WriteLine()", "print()", "echo()"], explica: "WriteLine pertence à classe Console." },
      { tipo: "completar", pergunta: "Complete para declarar um texto.", codigo: '___ nome = "Ana";', resposta: ["string", "var"], explica: "string é o tipo de texto." },
      { tipo: "escolha", pergunta: "O que um bool guarda?", opcoes: ["true ou false", "Qualquer número", "Textos longos"], explica: "bool é verdadeiro ou falso." }
    ] },
  { id: "php", nome: "PHP", sigla: "php", cor: "#4C6EF5",
    livro: { titulo: "Sites no servidor", texto: "PHP roda no servidor. Variáveis começam com $ e echo mostra o resultado.", codigo: '<?php\n$nome = "Ana";\necho "Olá, " . $nome;' },
    exercicios: [
      { tipo: "escolha", pergunta: "Com que símbolo começa uma variável?", opcoes: ["$", "@", "#"], explica: "Toda variável em PHP começa com $." },
      { tipo: "completar", pergunta: "Complete para mostrar Oi.", codigo: '___ "Oi";', resposta: ["echo", "print"], explica: "echo envia o texto para a página." },
      { tipo: "escolha", pergunta: "Qual operador junta dois textos?", opcoes: [".", "+", "&"], explica: "No PHP, o ponto concatena." }
    ] },
  { id: "ruby", nome: "Ruby", sigla: "Rb", cor: "#C92A2A",
    livro: { titulo: "Código que parece frase", texto: "puts mostra texto. Dentro de aspas duplas, #{ } coloca o valor de uma variável.", codigo: 'nome = "Ana"\nputs "Olá, #{nome}"\n3.times { puts "Oi" }' },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual mostra texto e pula linha?", opcoes: ["puts", "say", "write_line"], explica: "puts vem de put string." },
      { tipo: "completar", pergunta: "Complete para repetir 3 vezes.", codigo: '3.___ do\n  puts "Oi"\nend', resposta: ["times"], explica: "times repete o bloco." },
      { tipo: "escolha", pergunta: "Qual coloca o valor de nome no texto?", opcoes: ['"Oi, #{nome}"', "'Oi, #{nome}'", '"Oi, ${nome}"'], explica: "A interpolação usa #{ } e só funciona em aspas duplas." }
    ] },
  { id: "go", nome: "Go", sigla: "Go", cor: "#0C8599",
    livro: { titulo: "Simples e rápida", texto: "Em Go, funções começam com func e o pacote fmt mostra texto. := cria uma variável já com valor.", codigo: 'package main\n\nimport "fmt"\n\nfunc main() {\n  nome := "Ana"\n  fmt.Println("Olá,", nome)\n}' },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual palavra cria uma função?", opcoes: ["func", "def", "function"], explica: "Go usa func." },
      { tipo: "completar", pergunta: "Complete para mostrar Oi. Maiúsculas contam.", codigo: 'fmt.___("Oi")', resposta: ["Println", "Print"], explica: "Nomes exportados começam com maiúscula." },
      { tipo: "escolha", pergunta: "O que := faz?", opcoes: ["Declara e atribui uma variável", "Compara dois valores", "Soma e guarda"], explica: "O tipo é deduzido pelo valor." }
    ] },
  { id: "rust", nome: "Rust", sigla: "Rs", cor: "#A0522D",
    livro: { titulo: "Segurança em primeiro lugar", texto: "Em Rust, variáveis não mudam a menos que você escreva mut.", codigo: 'fn main() {\n  let mut pontos = 0;\n  pontos += 10;\n  println!("{}", pontos);\n}' },
    exercicios: [
      { tipo: "escolha", pergunta: "Uma variável criada só com let é:", opcoes: ["Imutável", "Mutável", "Global"], explica: "Para mudar, use let mut." },
      { tipo: "completar", pergunta: "Complete para o contador poder mudar.", codigo: "let ___ contador = 0;", resposta: ["mut"], explica: "mut vem de mutável." },
      { tipo: "escolha", pergunta: "Em println!, o que o ! indica?", opcoes: ["Que é uma macro", "Que é um erro", "Que é um comentário"], explica: "Macros são chamadas com !." }
    ] },
  { id: "sql", nome: "SQL", sigla: "SQL", cor: "#2B8A3E", semCaixa: true,
    livro: { titulo: "Perguntas ao banco de dados", texto: "SELECT busca dados, FROM diz a tabela e WHERE filtra as linhas.", codigo: "SELECT nome\nFROM alunos\nWHERE idade > 18;" },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual comando busca dados?", opcoes: ["SELECT", "GET", "SEARCH"], explica: "Consultas começam com SELECT." },
      { tipo: "completar", pergunta: "Complete para filtrar maiores de 18.", codigo: "SELECT * FROM alunos\n___ idade > 18;", resposta: ["where"], explica: "WHERE define a condição." },
      { tipo: "escolha", pergunta: "O que o * significa em SELECT *?", opcoes: ["Todas as colunas", "Multiplicar as linhas", "Só a primeira coluna"], explica: "O asterisco pede todas as colunas." }
    ] },
  { id: "kotlin", nome: "Kotlin", sigla: "Kt", cor: "#9C36B5",
    livro: { titulo: "Apps Android", texto: "Kotlin é muito usada no Android. val não pode ser reatribuído, var pode.", codigo: 'fun main() {\n  val nome = "Ana"\n  println("Olá, $nome")\n}' },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual cria um valor que não pode ser reatribuído?", opcoes: ["val", "var", "let"], explica: "val é somente leitura." },
      { tipo: "completar", pergunta: "Complete a função principal.", codigo: "___ main() { }", resposta: ["fun"], explica: "Funções começam com fun." },
      { tipo: "escolha", pergunta: "O que o tipo String? aceita?", opcoes: ["Um texto ou null", "Um texto ou um número", "Só perguntas"], explica: "O ? permite o valor null." }
    ] },
  { id: "swift", nome: "Swift", sigla: "Sw", cor: "#E8590C",
    livro: { titulo: "Apps para iPhone", texto: "Swift é a linguagem principal da Apple. let cria constantes e var cria variáveis.", codigo: 'let nome = "Ana"\nprint("Olá, \\(nome)")' },
    exercicios: [
      { tipo: "escolha", pergunta: "Qual cria uma constante?", opcoes: ["let", "var", "const"], explica: "Em Swift, constante é let." },
      { tipo: "completar", pergunta: "Complete o tipo de número inteiro.", codigo: "var pontos: ___ = 10", resposta: ["Int"], explica: "Int começa com maiúscula." },
      { tipo: "escolha", pergunta: "Como colocar a variável dentro do texto?", opcoes: ['"Oi, \\(nome)"', '"Oi, #{nome}"', '"Oi, {nome}"'], explica: "Swift usa \\( )." }
    ] }
];
