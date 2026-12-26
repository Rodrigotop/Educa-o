const c = require("./montar");
module.exports = {
"portugues/periodo-simples": c([
 "Essenciais|Sujeito (sobre quem se declara) e predicado (o que se declara).|\"O termo destacado exerce função de...\"",
 "Integrantes e acessórios|Integrantes: objeto direto e indireto, complemento nominal, agente da passiva. Acessórios: adjunto adnominal, adjunto adverbial e aposto. Vocativo é independente."],
 "Coloque a frase na ordem direta antes de analisar.",
 ["Termo|Teste","Sujeito|Quem? + verbo","Objeto direto|sem preposição obrigatória","Objeto indireto|verbo pede preposição","Complemento nominal|nome pede preposição"],
 ["Sujeito posposto|Em 'Chegaram os alunos', alunos é sujeito.","Adjunto x complemento|Em 'amor de mãe' (a mãe ama) é adjunto; em 'amor à mãe' é complemento.","Se indeterminador|Precisa-se de vendedores: sujeito indeterminado."],
 ["Ache o verbo.","Pergunte pelo sujeito.","Depois analise os complementos."]),
"portugues/periodo-composto": c([
 "Coordenação|Orações sintaticamente independentes: aditiva, adversativa, alternativa, conclusiva, explicativa ou assindética.|\"A oração destacada classifica-se como...\"",
 "Subordinação|Substantivas (equivalem a 'isso'), adjetivas (restritivas ou explicativas) e adverbiais (indicam circunstância)."],
 "Com vírgula, a adjetiva explica o todo; sem vírgula, restringe a uma parte.",
 ["Oração|Teste","Substantiva|trocar por 'isso'","Adjetiva|começa por relativo","Adverbial|indica causa, tempo, condição etc.","Explicativa coordenada|costuma justificar ordem ou suposição"],
 ["Que integrante x relativo|Relativo pode ser trocado por o qual.","Causa x explicação|Causa produz o fato; explicação justifica o que se disse.","Reduzidas|Usam infinitivo, gerúndio ou particípio."],
 ["Conte os verbos.","Teste 'isso' e 'o qual'.","Classifique pelo conectivo e pelo sentido."]),
"portugues/concordancia": c([
 "Verbal|O verbo concorda com o núcleo do sujeito em número e pessoa.|\"Há correta concordância em...\"",
 "Impessoais|Haver (existir) e fazer (tempo) ficam na 3ª pessoa do singular.",
 "Nominal|Artigos, adjetivos, pronomes e numerais concordam com o substantivo."],
 "Sujeito distante ou depois do verbo é a armadilha mais comum.",
 ["Certo|Regra","Houve muitos erros.|haver impessoal","Existem muitos erros.|existir varia","Vendem-se casas.|passiva sintética","Precisa-se de casas.|se indeterminador","Seguem anexas as fotos.|anexo concorda"],
 ["É proibido|Invariável sem artigo; com artigo concorda: é proibida a entrada.","Obrigado|Concorda com quem fala.","A maioria dos alunos|Aceita singular ou plural."],
 ["Ache o núcleo do sujeito.","Ignore o que está entre ele e o verbo."]),
"portugues/regencia": c([
 "Regência verbal|Estuda a preposição que o verbo exige.|\"A regência está de acordo com a norma-padrão em...\"",
 "Regência nominal|Nomes também pedem preposição: necessidade de, apto a, compatível com, preferível a."],
 "O pronome relativo recebe a preposição do verbo: o filme a que assisti.",
 ["Verbo|Norma-padrão","assistir (ver)|assistir ao jogo","visar (almejar)|visar ao cargo","preferir|preferir isto a aquilo","obedecer|obedecer à lei","implicar (acarretar)|implica custos"],
 ["Preferir mais do que|Construção incorreta.","Chegar e ir|Pedem a: cheguei ao trabalho.","Esquecer|Esqueci o nome, ou esqueci-me do nome."],
 ["Ache o verbo que rege.","Veja o sentido em que foi usado.","Confira a preposição antes do relativo."]),
"portugues/pontuacao": c([
 "Vírgula|Separa itens, vocativo, aposto, adjunto adverbial deslocado e orações explicativas.|\"A supressão das vírgulas...\"",
 "Outros sinais|Ponto e vírgula separa partes extensas; dois-pontos anunciam; travessões e parênteses intercalam."],
 "Não se separa por vírgula o sujeito do verbo, nem o verbo do complemento.",
 ["Uso|Exemplo","Vocativo|Ana, venha.","Aposto|Brasília, a capital, cresceu.","Adjunto antecipado|Ontem à noite, choveu.","Elipse|Eu li o livro; ela, a revista."],
 ["Vírgula pela pausa|A regra é sintática.","Antes de 'e'|Pode ocorrer com sujeitos diferentes.","Uma vírgula só|Intercalação exige abrir e fechar."],
 ["Identifique sujeito, verbo e complemento.","Veja o que está intercalado."]),
"portugues/sinonimos": c([
 "Sinônimos e antônimos|Sinônimos têm sentido próximo; antônimos, oposto. A troca depende do contexto.|\"A palavra pode ser substituída sem prejuízo por...\"",
 "Homônimos e parônimos|Homônimos têm som ou grafia igual; parônimos são apenas parecidos."],
 "Nenhum sinônimo serve em todo contexto.",
 ["Par|Diferença","descrição x discrição|relato x reserva","emergir x imergir|vir à tona x mergulhar","ratificar x retificar|confirmar x corrigir","cessão x sessão x seção|ceder x reunião x divisão"],
 ["Iminente x eminente|Prestes a ocorrer x ilustre.","Tráfego x tráfico|Trânsito x comércio ilegal.","Flagrante x fragrante|Evidente x perfumado."],
 ["Substitua na própria frase.","Confira sentido e regência."]),
"portugues/denotacao": c([
 "Denotação|Sentido literal, de dicionário.|\"A palavra foi empregada em sentido figurado em...\"",
 "Conotação|Sentido figurado, que depende do contexto e sugere ideias ou emoções."],
 "Texto informativo também pode usar conotação.",
 ["Denotativo|Conotativo","A pedra caiu.|Ele é uma pedra no caminho.","O cão latiu.|Que vida de cão.","A luz acendeu.|Ela deu à luz a ideia."],
 ["Expressão comum|'Pé da mesa' já é figurado (catacrese).","Literalidade forçada|Leia o contexto.","Gênero|Não define sozinho o sentido."],
 ["Pergunte se a leitura literal é possível.","Se for absurda, o uso é figurado."]),
"portugues/ambiguidade": c([
 "O que é|Possibilidade de duas ou mais leituras de uma frase.|\"Há ambiguidade em...\"",
 "Causas comuns|Possessivo seu/sua, pronome relativo com dois antecedentes e adjunto mal posicionado."],
 "Em texto técnico é defeito; em humor e propaganda pode ser intencional.",
 ["Ambígua|Clara","João disse a Pedro que seu carro quebrou.|João disse a Pedro: 'meu carro quebrou'.","Vi o menino com o binóculo.|Usei o binóculo para ver o menino.","Parou o ônibus correndo.|Correndo, ele parou o ônibus."],
 ["Seu|Troque por dele ou dela.","Que|Veja a qual nome se refere.","Ordem|Aproxime o termo do que ele modifica."],
 ["Tente ler de duas formas.","Escolha a reescrita que deixa só uma."]),
"portugues/figuras": c([
 "Figuras de palavra|Metáfora (comparação implícita), comparação (com conectivo), metonímia (troca por proximidade).|\"Identifique a figura presente em...\"",
 "Pensamento e sintaxe|Antítese, paradoxo, ironia, hipérbole, eufemismo, personificação, elipse, zeugma, pleonasmo e anáfora."],
 "Antítese opõe ideias; paradoxo une opostos numa mesma coisa.",
 ["Figura|Exemplo","Metáfora|Ela é um sol.","Metonímia|Li Machado.","Hipérbole|Já falei mil vezes.","Eufemismo|Ele nos deixou.","Personificação|O vento sussurrava."],
 ["Metáfora x comparação|A comparação tem como, tal qual etc.","Zeugma|Omite termo já dito.","Pleonasmo vicioso|'Subir para cima' é erro."],
 ["Procure o conectivo comparativo.","Veja se há troca, exagero, suavização ou oposição."])
};
