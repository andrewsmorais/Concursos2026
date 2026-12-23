import type { Lesson } from './visual-lessons'

export const pmesNoticeUrl = 'https://www.doe.sp.gov.br/executivo/secretaria-da-seguranca-publica/edital-de-concurso-publico-n-dp-4-321-26-202611041336161962254080'
const federal: [string,string] = ['Constituição Federal','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm']
const paulista: [string,string] = ['Constituição paulista · Alesp','https://www.al.sp.gov.br/repositorio/legislacao/constituicao/1989/constituicao-0-05.10.1989.html']
const access: [string,string] = ['Decreto paulista 68.155/2023','https://www.al.sp.gov.br/repositorio/legislacao/decreto/2023/decreto-68155-09.12.2023.html']

function lesson(subject: string, title: string, branches: Lesson['branches'], exercise: Lesson['exercise'],
  source: Lesson['source'] = ['PM-SP · Anexo B do edital',pmesNoticeUrl]): Lesson {
  return { subject, title, branches, exercise, source, focus:'PM-SP · Aluno-Soldado',
    intro:'Use os exemplos para revisar o conteúdo e resolva a questão ao final da página.',
    tip:'Justifique a sua escolha com uma regra, uma evidência ou uma etapa do cálculo.' }
}

export const pmesLessons = {
  atualidadesPanorama2026: lesson('Atualidades','Panorama comentado de 2026 até dezembro',[
    ['Eleições gerais',['TSE','Turnos'],'O calendário do TSE marcou o primeiro turno em 4 de outubro e o segundo, onde necessário, em 25 de outubro. O segundo turno se aplica às disputas para a Presidência e os governos estaduais e distrital, quando cabível.'],
    ['Representação',['Executivo','Legislativo'],'Nas eleições de 2026, o eleitorado escolheu representantes para o Executivo e para o Legislativo. Compare a escolha majoritária de senadores com a eleição proporcional de deputados.'],
    ['Preços',['IBGE','IPCA'],'O IPCA passou de 0,14% em outubro para 0,36% em novembro de 2026. Isso representa aceleração de 0,22 ponto percentual. A taxa do mês e o acumulado em 12 meses têm bases temporais distintas.'],
    ['Clima',['ONU','Antalya'],'A COP31 ocorreu em Antalya, na Turquia, em novembro de 2026. É a conferência das partes da convenção climática da ONU. Distinga negociação internacional de medida nacional de implementação.'],
    ['Cultura e esporte',['Mundial','Três sedes'],'A Copa do Mundo masculina de 2026 teve sedes no Canadá, nos Estados Unidos e no México. Ao estudar a primeira edição com 48 seleções, compare ampliação da participação, formato e efeitos para as sedes.'],
    ['Leitura de fontes',['Período','Verificação'],'Compare data do acontecimento com data de publicação. Para indicadores, anote unidade e período. Para convenções, identifique o organismo e o documento publicado.'],
  ],['A alta de 0,14% para 0,36% no IPCA mensal corresponde a quantos pontos percentuais?','0,22 ponto percentual. Subtraia 0,14 de 0,36. O resultado não é a variação relativa do índice.'],['IBGE · IPCA e INPC de novembro de 2026','https://ftp.ibge.gov.br/Precos_Indices_de_Precos_ao_Consumidor/INPC/Fasciculo_Indicadores_IBGE/ipca-inpc_202611caderno.pdf']),
  pmesPortugues: lesson('Português','Vocabulário, classes de palavras e pontuação',[
    ['Sentido no contexto',['Literal','Figurado'],'Em “a notícia abriu portas”, o verbo significa criar oportunidades. Na troca por um sinônimo, confira se a intensidade e o registro da frase se mantêm.'],
    ['Classes de palavras',['Nome','Modificador'],'Em “os novos avisos chegaram cedo”, novos caracteriza avisos e cedo modifica chegaram. Identifique a função na frase antes de classificar a palavra.'],
    ['Pronomes',['Referência','Colocação'],'Em “A equipe leu o aviso e o publicou”, o retoma aviso. Com negação, escreva “não o publicou”. Observe se a troca deixa dois possíveis referentes.'],
    ['Regência e crase',['Preposição','Artigo'],'Em “respondeu à mensagem”, responder pede a preposição a e mensagem aceita o artigo a. O paralelo masculino “respondeu ao pedido” ajuda a conferir.'],
    ['Concordância',['Sujeito','Núcleo'],'Em “faltaram duas folhas”, o sujeito vem depois do verbo. Já em “havia duas folhas”, haver tem sentido de existir e fica no singular.'],
    ['Pontuação',['Adjunto','Oração'],'Compare “Depois da reunião, a equipe saiu” e “A equipe saiu”. Uma vírgula pode marcar um adjunto deslocado. Evite isolar sujeito e verbo por uma vírgula.'],
  ],['Em “Não o encontrei no arquivo”, qual palavra favorece a colocação do pronome antes do verbo?','A palavra não. A negação é um contexto de próclise.']),
  pmesProblemas: lesson('Matemática','Frações, razão e problemas de primeiro grau',[
    ['Frações',['Denominador','Equivalência'],'Para somar 3/8 com 1/4, escreva 1/4 como 2/8. O resultado é 5/8. Para dividir por uma fração não nula, multiplique pelo seu inverso.'],
    ['Fração de um total',['Parte','Todo'],'Se 3/5 de uma fila foram atendidos, faltam 2/5. Se faltam 18 pessoas, o total é 18 ÷ (2/5) = 45.'],
    ['Regra de três',['Direta','Inversa'],'A 12 páginas por minuto, 60 páginas levam 5 minutos. Para os mesmos 60 itens, dobrar a velocidade reduz o tempo à metade. Anote a unidade de cada taxa.'],
    ['Equação',['Modelagem','Verificação'],'Se o triplo de um número menos 7 é 29, escreva 3x − 7 = 29. Some 7 aos dois lados e divida por 3. Confira x = 12 na condição original.'],
    ['Sistema',['Duas condições','Eliminação'],'Com x + y = 18 e 2x + y = 25, subtraia a primeira equação da segunda. Isso dá x = 7 e y = 11. Confira as duas condições.'],
    ['Medida e gráfico',['Unidade','Leitura'],'Para comparar 2,5 m com 240 cm, escreva 2,5 m como 250 cm. Em um gráfico, leia a unidade do eixo e verifique se cada divisão vale a mesma quantidade.'],
  ],['Em uma turma, 3/8 dos 40 alunos usam transporte escolar. Quantos alunos são?','15 alunos. Divida 40 por 8 e multiplique por 3.']),
  pmesGeografiaTerritorio: lesson('Geografia','Território brasileiro e problemas ambientais',[
    ['Espaço brasileiro',['Regiões','Ocupação'],'A divisão regional agrupa estados. Redes de transporte e serviços cruzam esses limites. Em mapas econômicos, compare o período e a unidade territorial.'],
    ['Bacias hidrográficas',['Divisor','Jusante'],'Uma bacia reúne a área que contribui para um rio e seus afluentes. Uma alteração a montante pode afetar comunidades a jusante.'],
    ['Clima e vegetação',['Regime de chuvas','Biomas'],'Compare chuvas ao longo do ano, altitude e disponibilidade de água. Tempo é a condição momentânea. Clima descreve padrões observados em um período longo.'],
    ['Fontes de energia',['Matriz','Impactos'],'A matriz elétrica trata da geração de eletricidade. A matriz energética inclui outros usos, como combustível dos transportes. Compare os indicadores antes de interpretar um gráfico.'],
    ['Urbanização',['Rede urbana','Risco'],'Hierarquia urbana se relaciona à oferta de serviços e à influência sobre outros municípios. A impermeabilização do solo amplia o escoamento e pode agravar alagamentos.'],
    ['Economia e ambiente',['Uso do solo','Degradação'],'Atividades agropecuárias e industriais dependem de infraestrutura e recursos. Compare os efeitos do uso do solo sobre erosão, água e cobertura vegetal.'],
  ],['Qual ação tende a diminuir o escoamento superficial em uma rua?','Aumentar a área permeável. Isso favorece a infiltração da água da chuva.']),
  pmesOffice: lesson('Informática','Windows e tarefas de Word, Excel e PowerPoint 2016',[
    ['Arquivos',['Atalho','Área de transferência'],'Copiar guarda uma representação do item para colar. Recortar e colar move o arquivo. Excluir um atalho não apaga o arquivo que ele aponta.'],
    ['Word',['Seção','Página'],'Use uma quebra de página para começar em nova folha. Use uma quebra de seção para mudar colunas, orientação ou cabeçalhos em parte do documento. Confira a opção de vincular ao anterior.'],
    ['Campos e referências',['Legenda','Sumário'],'O índice de títulos do documento usa estilos de título. A legenda identifica e numera figuras ou tabelas. Atualize os campos após mover o conteúdo e revise a prévia de impressão.'],
    ['Excel',['Referência','Classificação'],'Em =$A2*B$1, a coluna A fica fixa e a linha 1 fica fixa. Para ordenar registros, selecione a tabela inteira e indique o cabeçalho. Ordenar uma coluna isolada pode desalinhar os registros.'],
    ['Excel e impressão',['Dados externos','Macros'],'Importar um CSV traz dados externos. Verifique delimitador e tipos. Área de impressão limita o que sai no papel. Macros automatizam ações e exigem cuidado com arquivos de origem desconhecida.'],
    ['PowerPoint',['Anotação','Ação'],'Anotações apoiam o apresentador. Um botão de ação pode levar a outro slide. Animações alteram objetos do slide e transições controlam a passagem entre slides.'],
  ],['Qual recurso permite mudar a orientação de apenas uma parte de um documento do Word?','A quebra de seção. Ela permite aplicar um layout diferente ao trecho delimitado.'],['Ajuda do Microsoft 365','https://support.microsoft.com/pt-br/microsoft-365']),
  pmesColaboracao: lesson('Informática','Internet, e-mail, Google Workspace e Teams',[
    ['Navegação',['URL','Pesquisa'],'Uma URL pode incluir protocolo, domínio, caminho e parâmetros. Use aspas na busca por frase exata e confira a prévia de impressão antes de salvar uma página.'],
    ['Correio',['Destinatários','Anexo'],'Para identifica destinatários diretos, Cc envia cópia visível e Cco omite esses destinatários dos demais. Anexar envia uma cópia. Um link pode exigir permissão.'],
    ['Agenda e Meet',['Evento','Videoconferência'],'A Agenda permite convidar participantes e marcar horário. Um link do Meet oferece a sala da reunião. O Chat serve para troca de mensagens e conversas em grupo.'],
    ['Arquivos no Drive',['Visualizar','Editar'],'Compartilhe com a menor permissão suficiente. Um leitor abre o material. Um editor pode alterar o conteúdo. A edição colaborativa acontece em Documentos, Planilhas e Apresentações.'],
    ['Formulários',['Coleta','Exportação'],'Formulários organiza perguntas e respostas. Vincular uma planilha facilita resumir a coleta. Perguntas obrigatórias impedem o envio enquanto estiverem em branco.'],
    ['Teams',['Chat','Equipe'],'Chat serve a conversas diretas ou em grupo. Uma equipe organiza membros e canais de trabalho, reuniões, chamadas e acesso aos arquivos compartilhados.'],
  ],['Como compartilhar um rascunho no Drive para leitura, sem permitir alterações?','Atribua permissão de leitor. O destinatário pode abrir o arquivo, mas não editá-lo.'],['Central de aprendizagem do Google Workspace','https://support.google.com/a/users/']),
  pmesSic: lesson('Administração Pública','SIC, negativas e recursos de acesso à informação',[
    ['SIC',['Solicitação','Acompanhamento'],'O Serviço de Informações ao Cidadão recebe pedidos de acesso e orienta o acompanhamento. Descreva com clareza o documento ou dado e o período desejado.'],
    ['Divulgação',['Ativa','Passiva'],'Divulgar dados de interesse coletivo sem pedido é transparência ativa. Responder a uma solicitação é transparência passiva. Um portal de divulgação pode indicar onde encontrar a informação.'],
    ['Resposta',['Acesso parcial','Fundamentação'],'Quando parte do conteúdo tiver restrição, verifique se o trecho público pode ser fornecido com ocultação do trecho protegido. A negativa deve indicar seus fundamentos.'],
    ['Prazos',['20 dias','Prorrogação'],'Se o acesso imediato não for possível, a LAI prevê resposta em até 20 dias. A prorrogação por 10 dias exige justificativa expressa e ciência do requerente.'],
    ['Recurso',['Ciência','Autoridade superior'],'A LAI prevê recurso em até 10 dias a contar da ciência da negativa. A autoridade hierarquicamente superior manifesta-se em até 5 dias. Para outras instâncias estaduais, consulte o decreto.'],
    ['Restrições',['Dados pessoais','Classificação'],'A proteção de informação pessoal e a classificação por grau de sigilo são regimes distintos. Aplique o fundamento correspondente ao tipo de informação.'],
  ],['O órgão pode fornecer só a parte pública de um documento com trecho legalmente sigiloso?','Sim. O art. 7º, § 2º, da LAI garante acesso à parte não sigilosa, com ocultação da parte protegida.'],access),
  pmesNumeros: lesson('Matemática','Números, frações, múltiplos e médias',[
    ['Inteiros',['Sinais','Prioridade'],'Faça potências e as operações de multiplicação e divisão antes das somas e subtrações, respeitando parênteses. Em 4 − 3 × 2, o resultado é −2.'],
    ['Racionais',['Frações','Decimais'],'Some frações após igualar denominadores. 1/4 + 1/2 = 3/4, que corresponde a 0,75.'],
    ['Múltiplos',['MMC','Repetição'],'Quando períodos começam juntos, o mínimo múltiplo comum informa a primeira repetição conjunta. Intervalos de 6 e 8 dias coincidem de novo após 24 dias.'],
    ['Proporção',['Direta','Inversa'],'Se a taxa por unidade é fixa, dobrar a quantidade dobra o total. Para uma mesma tarefa com produtividade constante, dobrar o número de pessoas divide o tempo por dois.'],
    ['Porcentagem',['Base','Variação'],'Aplique cada percentual à sua base. Em R$ 200, cobrar 10% a mais e depois reduzir 10% dá R$ 198, pois as bases diferem.'],
    ['Média',['Soma','Quantidade'],'A média simples de 7, 9 e 14 é 30 ÷ 3 = 10. Para encontrar um valor faltante, multiplique a média pela quantidade e subtraia a soma conhecida.'],
  ],['Dois avisos se repetem a cada 8 e 12 dias, começando juntos. Quando voltam a coincidir?','Depois de 24 dias. É o menor múltiplo positivo comum de 8 e 12.']),
  pmesGeometria: lesson('Matemática','Equações, medidas, geometria e gráficos',[
    ['Equação',['Incógnita','Equivalência'],'Modele a frase em uma igualdade. Se três valores iguais mais R$ 18 totalizam R$ 72, resolva 3x + 18 = 72 e confira x = 18 no enunciado.'],
    ['Sistemas',['Substituição','Eliminação'],'Se x + y = 18 e x − y = 4, somar as duas equações elimina y. Daí 2x = 22, x = 11 e y = 7.'],
    ['Unidades',['Tempo','Área','Capacidade'],'Uma hora tem 60 minutos. Um quadrado de 1 m tem 10.000 cm² de área. Um litro equivale a 1 dm³, e converter áreas exige elevar o fator linear ao quadrado.'],
    ['Medidas geométricas',['Perímetro','Área','Volume'],'No retângulo de lados 6 e 4 m, o contorno mede 20 m e a área é 24 m². Um prisma de base com essa área e altura de 2 m tem volume de 48 m³.'],
    ['Pitágoras',['Catetos','Hipotenusa'],'Num triângulo retângulo, some os quadrados dos catetos para obter o quadrado da hipotenusa. Catetos 5 e 12 produzem hipotenusa 13.'],
    ['Dados',['Gráfico','Tabela'],'Leia unidade, escala e período antes de comparar as barras. Em gráfico com eixo truncado, use os valores numéricos para medir a diferença.'],
  ],['Qual o volume, em litros, de um recipiente retangular de 4 dm por 3 dm por 2 dm?','24 litros. O volume é 4 × 3 × 2 = 24 dm³. Cada dm³ equivale a um litro.']),
  pmesHistoriaGeral: lesson('História','Guerras mundiais, Guerra Fria e globalização',[
    ['Primeira Guerra',['Alianças','Imperialismo'],'Alianças, disputas imperiais e nacionalismos ajudam a explicar o conflito de 1914 a 1918. Separe essas condições do atentado de Sarajevo, que precipitou a crise.'],
    ['Entre guerras',['Versalhes','Crise de 1929'],'O Tratado de Versalhes redefiniu fronteiras e impôs condições à Alemanha. A crise de 1929 agravou instabilidades e desemprego, com efeitos políticos distintos em cada país.'],
    ['Nazifascismo',['Autoritarismo','Perseguição'],'Identifique nacionalismo autoritário, repressão política e, no nazismo, o racismo de Estado que levou ao genocídio de judeus e à perseguição de outros grupos.'],
    ['Segunda Guerra',['Expansão','Pós-guerra'],'A invasão da Polônia em 1939 desencadeou a declaração de guerra britânica e francesa à Alemanha. O pós-guerra trouxe a ONU e mudanças na distribuição de poder internacional.'],
    ['Guerra Fria',['Blocos','Conflitos regionais'],'Estados Unidos e União Soviética disputaram influência política, militar e tecnológica. Berlim, Coreia e Cuba revelam formas diferentes de confronto.'],
    ['Globalização',['Fluxos','Política econômica'],'Redes financeiras, produtivas e informacionais conectam economias de maneira desigual. Liberalização comercial, privatização e desregulamentação são políticas associadas ao neoliberalismo.'],
  ],['A disputa espacial entre EUA e URSS é característica de qual período?','Da Guerra Fria, quando conquistas científicas também serviam à competição entre os blocos.']),
  pmesHistoriaBrasil: lesson('História','Brasil de 1930 à Constituição de 1988',[
    ['1930',['Ruptura','Centralização'],'A ruptura de 1930 encerrou a Primeira República e levou Vargas ao Governo Provisório. O Executivo federal ampliou sua capacidade de intervenção nos estados.'],
    ['Era Vargas',['1934','Estado Novo'],'A Constituição de 1934 reorganizou direitos e instituições. Em 1937, o Estado Novo centralizou o poder, dissolveu o Legislativo e impôs outra Constituição.'],
    ['Constituições',['1889','1946','1967'],'A República começou em 1889 e teve Constituição em 1891. A de 1946 marcou a redemocratização após o Estado Novo. A de 1967 consolidou o quadro institucional do regime militar.'],
    ['Regime militar',['1964','AI-5'],'O golpe de 1964 iniciou um regime autoritário. O AI-5 ampliou poderes de exceção em 1968, com restrições de direitos e repressão a opositores.'],
    ['Movimentos sociais',['Sindicatos','Diretas Já'],'Greves, movimentos populares e campanhas de direitos ampliaram a participação na abertura política. A campanha das Diretas Já pressionou por eleições presidenciais diretas.'],
    ['Redemocratização',['Anistia','Constituinte'],'A anistia de 1979, a transição presidencial de 1985 e a Constituição de 1988 são marcos distintos. Localize cada evento e indique sua função na transição.'],
  ],['Qual Constituição foi promulgada após o encerramento do Estado Novo?','A de 1946, no contexto de restabelecimento de instituições democráticas.']),
  pmesGeografia: lesson('Geografia','Geopolítica, população e natureza brasileira',[
    ['Ordem mundial',['Poder','Blocos'],'Compare polos políticos e econômicos, organismos multilaterais e blocos regionais. Uma cadeia produtiva pode distribuir extração, fabricação e venda por países diferentes.'],
    ['Natureza',['Relevo','Clima','Vegetação'],'Cruze altitude, circulação atmosférica e disponibilidade de água para interpretar paisagens. Compare bacias hidrográficas pelo sentido de escoamento e pela ocupação a montante.'],
    ['População',['Densidade','Migração'],'Densidade é população dividida pela área. O saldo migratório compara entradas e saídas. Uma pirâmide etária ajuda a distinguir estrutura de idade de crescimento total.'],
    ['Economia',['Indústria','Urbanização','Agropecuária'],'Indústria e serviços se distribuem conforme redes de transporte, mão de obra e mercado. A modernização no campo pode elevar produtividade e reorganizar o emprego.'],
    ['Energia',['Matriz','Oferta'],'Diferencie matriz energética, que contabiliza todas as fontes usadas, de matriz elétrica, que se refere à eletricidade. Compare regularidade, custo e impactos das fontes.'],
    ['Meio ambiente',['Impacto','Vulnerabilidade'],'Relacionar desmatamento, impermeabilização do solo e ocupação de áreas de risco ajuda a explicar efeitos locais. Ao ler um mapa, confira escala e legenda.'],
  ],['Se entram 1.400 pessoas e saem 950 em um ano, qual é o saldo migratório?','Mais 450 pessoas, calculado pelas entradas menos as saídas no mesmo período.']),
  pmesAtualidades: lesson('Atualidades','Notícias políticas, econômicas, sociais e culturais',[
    ['Recorte',['Maio de 2026','Data do fato'],'O Anexo B recua seis meses a partir da publicação do edital. Estude acontecimentos do Brasil e do exterior a partir de maio de 2026 e confira a data efetiva do fato.'],
    ['Política',['Órgão','Competência'],'Para cada decisão, anote instituição, data e efeito. Diferencie proposta em debate, decisão publicada e medida já em execução.'],
    ['Economia',['Inflação','Emprego'],'Separe níveis e variações. Se uma taxa vai de 5% para 6%, cresce 1 ponto percentual. Registre o período e a fonte do indicador antes de comparar.'],
    ['Sociedade',['Políticas públicas','Grupos afetados'],'Registre o problema, a população atingida e o tipo de resposta institucional. Compare números absolutos e taxas para evitar conclusões sobre populações de tamanhos diferentes.'],
    ['Cultura',['Evento','Contexto'],'O Mundial masculino de futebol de 2026 teve sedes em Canadá, Estados Unidos e México. Use eventos culturais e esportivos para revisar participantes, locais e efeitos.'],
    ['Revisão',['Linha do tempo','Fonte primária'],'Monte uma ficha com acontecimento, data, lugar, instituição e consequência. Revise os pontos que distinguem dois acontecimentos próximos.'],
  ],['Se uma taxa passa de 5% para 6%, quantos pontos percentuais ela sobe?','1 ponto percentual. A variação relativa é 20%, calculada em relação ao valor inicial de 5%.']),
  pmesInformatica: lesson('Informática','Windows 10, Office 2016 e colaboração online',[
    ['Windows',['Arquivos','Atalhos'],'Crie pastas de teste. Use copiar para duplicar e recortar para mover ao colar. Um atalho aponta para o destino e pode ser apagado independentemente do arquivo original.'],
    ['Word',['Seções','Campos','Impressão'],'Uma quebra de página muda a posição do texto. Uma quebra de seção permite variar cabeçalho ou layout. Exercite colunas, tabelas, listas, legendas, caixas de texto e campos de numeração.'],
    ['Excel',['Funções','Referências','Dados'],'Teste SOMA, MÉDIA, referências mistas e ordenação com cabeçalhos. Pratique gráficos, área de impressão, importação de dados e reconheça que macros automatizam tarefas.'],
    ['PowerPoint',['Transição','Animação'],'Transição atua na passagem entre slides. Animação atua em objetos dentro do slide. Treine anotações, guias, botões de ação, cabeçalhos e rodapés.'],
    ['Internet e e-mail',['URL','Anexos'],'Identifique domínio, caminho e parâmetros da URL. Teste busca e impressão. Em e-mail, diferencie anexar um arquivo de enviar um link que exige permissão.'],
    ['Colaboração',['Workspace','Teams'],'Use Gmail, Agenda, Meet, Chat e Drive para comunicação e arquivos. Pratique edição compartilhada em Documentos, Planilhas e Apresentações, coleta por Formulários e reuniões e grupos no Teams.'],
  ],['Que recurso determina o efeito de passagem de um slide para outro?','A transição. A animação atua em elementos do próprio slide.'],
  ['Ajuda do Microsoft 365','https://support.microsoft.com/pt-br/microsoft-365']),
  pmesConstituicao: lesson('Administração Pública','Direitos, administração e segurança na Constituição Federal',[
    ['Direitos individuais',['Art. 5º','Garantias'],'Distinga liberdade de manifestação, reunião e associação. Observe as condições e exceções escritas na Constituição para cada garantia.'],
    ['Remédios constitucionais',['HC','HD','MS'],'Associe habeas corpus à liberdade de locomoção, habeas data ao conhecimento ou à retificação de dados pessoais em registros de caráter público e mandado de segurança à tutela nas hipóteses constitucionais.'],
    ['Direitos políticos',['Art. 14','Participação'],'Separe sufrágio, voto e instrumentos de participação direta. Confira hipóteses de voto obrigatório e facultativo e as condições de elegibilidade.'],
    ['Administração',['Arts. 37 e 38','Princípios'],'Revise os princípios expressos e o ingresso por concurso. Diferencie cargo efetivo, cargo em comissão e a situação de servidor no exercício de mandato eletivo.'],
    ['Militares estaduais',['Art. 42','Hierarquia e disciplina'],'Leia a definição constitucional dos militares dos Estados, do Distrito Federal e dos Territórios e as remissões expressas feitas pelo art. 42.'],
    ['Segurança pública',['Art. 144','Competências'],'Compare os órgãos enumerados e a competência constitucional de cada um. Organize a leitura por esfera, instituição e atribuição definida no texto.'],
  ],['Qual garantia protege a liberdade de locomoção contra ilegalidade ou abuso de poder?','O habeas corpus, previsto no art. 5º, inciso LXVIII.'],federal),
  pmesPaulista: lesson('Administração Pública','Poderes e servidores na Constituição paulista',[
    ['Executivo',['Governador','Vice-Governador'],'Leia as atribuições do Governador e as regras de substituição. Ao resolver uma questão, identifique o agente e a hipótese prevista na norma.'],
    ['Justiça Militar',['Poder Judiciário','Organização'],'Localize a Justiça Militar do Estado na estrutura do Judiciário paulista. Diferencie a organização judiciária da atuação da administração da corporação.'],
    ['Princípios estaduais',['Finalidade','Motivação','Interesse público'],'Compare a lista estadual com a do art. 37 da Constituição Federal. A norma paulista inclui, entre outras previsões, razoabilidade, finalidade e motivação.'],
    ['Servidores civis',['Direitos','Regime'],'Leia as normas estaduais para servidores civis. Identifique requisitos, garantias e exceções conforme o vínculo indicado no enunciado.'],
    ['Servidores militares',['Regime próprio','Remissões'],'Confira o capítulo estadual e suas remissões à Constituição Federal. Separe regras gerais do servidor e disposições específicas dos militares.'],
    ['Segurança pública',['Estrutura','Órgãos'],'Leia as disposições gerais e a seção da Polícia Militar no diploma paulista. Compare a organização no Estado com as balizas da Constituição Federal.'],
  ],['Qual princípio exige a exposição dos fundamentos de um ato nas hipóteses aplicáveis?','A motivação, expressamente indicada na Constituição paulista.'],paulista),
  pmesLai: lesson('Administração Pública','Lei de Acesso à Informação e Decreto 68.155',[
    ['Regra geral',['Publicidade','Sigilo'],'A publicidade orienta o acesso. Quando houver restrição, procure a base legal e verifique se é possível fornecer a parte pública do documento.'],
    ['Acesso ativo',['Divulgação','Independência de pedido'],'A administração divulga informações de interesse coletivo por iniciativa própria. O cidadão pode recorrer ao canal de pedidos para informações que não encontrou.'],
    ['Pedido',['Especificação','Motivação'],'Identifique a informação buscada. A administração não pode exigir justificativa sobre a razão de pedir informação de interesse público.'],
    ['Prazos',['Acesso imediato','Prorrogação'],'Forneça de imediato quando possível. A LAI prevê, nos demais casos, prazo de até 20 dias, prorrogável por mais 10 com justificativa e ciência do interessado.'],
    ['Dados e classificação',['Pessoal','Sigilo','Acesso parcial'],'Informações pessoais têm regime próprio. Diferencie essa proteção da classificação de sigilo e examine se o restante do documento pode ser disponibilizado.'],
    ['Aplicação paulista',['SIC','Negativa','Recurso'],'No Decreto 68.155, acompanhe o caminho do pedido à resposta, a comunicação dos motivos de negativa e as instâncias de recurso. Leia as atribuições de cada órgão.'],
  ],['A administração pode exigir motivo para permitir um pedido de informação de interesse público?','Não. A LAI veda exigir os motivos da solicitação.'],access),
} satisfies Record<string,Lesson>
