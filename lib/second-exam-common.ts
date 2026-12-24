import { textQuestions } from './question-bank'
import type { TrainingItem } from './exam-training'

export function bankItems(subject: 'portugues' | 'historia' | 'geografia', selections: [string, number, number[]][]): TrainingItem[] {
  const bank = new Map(textQuestions('concursos',subject,5).map(question => [question.id,question]))
  return selections.flatMap(([chapter,group,indices]) => indices.map(index => {
    const question = bank.get(`concursos-${subject}-${group}-${index}`)
    if (!question) throw new Error(`Item desconhecido: ${subject} ${group} ${index}`)
    const [a,b,c,d] = question.options.filter(option => option !== question.result)
    return [chapter,question.prompt,question.result,[a,b,c,d],question.explanation]
  }))
}

export const readingItems: TrainingItem[] = [
  ['inferencia','“A biblioteca passou a fechar uma hora mais tarde. A frequência noturna subiu, mas o acervo permaneceu do mesmo tamanho.” Qual conclusão o texto sustenta?','Mais pessoas frequentaram a biblioteca à noite após a mudança.',['A biblioteca comprou mais livros.','O uso diurno caiu pela metade.','A biblioteca deixou de emprestar livros.','O horário foi a única causa do aumento.'],'O texto informa a sequência temporal e o aumento noturno. Ele não isola a causa nem informa dados do horário diurno.'],
  ['conectivos','“A equipe reduziu a fila. Ainda assim, manteve o plantão.” Que relação estabelece “ainda assim”?','Concessão',['Adição neutra','Finalidade','Causa','Sucessão obrigatória'],'O plantão foi mantido apesar de uma circunstância que poderia levar à sua suspensão.'],
  ['tjGramatica','A pontuação está de acordo com a norma-padrão em qual frase?','Na manhã de terça-feira, a reunião foi cancelada.',['Na manhã de terça-feira a reunião, foi cancelada.','A reunião, foi cancelada pela equipe.','A equipe cancelou, a reunião da manhã.','A equipe, cancelou a reunião.'],'A vírgula marca o adjunto adverbial antecipado. Nas demais, separa sujeito e verbo ou verbo e complemento.'],
  ['tjGramatica','Qual frase emprega a crase corretamente?','A resposta foi enviada à unidade responsável.',['A resposta foi enviada à qualquer unidade.','A resposta chegou à tempo.','O aviso foi entregue à um servidor.','O setor começou à responder.'],'Enviar a introduz a preposição e unidade admite artigo feminino. Infinitivos, a expressão a tempo e os demais termos das opções não admitem essa fusão.'],
  ['inferencia','“A ponte já estava aberta quando os comerciantes retiraram as faixas.” O que a expressão “já estava aberta” indica?','A abertura ocorreu antes da retirada das faixas.',['A ponte nunca tinha sido fechada.','A retirada abriu a ponte.','As faixas foram retiradas no dia anterior.','O comércio determinou a reforma.'],'A oração com quando situa o segundo evento e o advérbio já indica que o primeiro estava concluído.'],
  ['tjGramatica','Qual redação mantém o verbo impessoal no padrão escrito?','Deve haver três registros válidos.',['Devem haver três registros válidos.','Houveram três registros válidos.','Haviam três registros válidos.','Podem haver três registros válidos.'],'Haver com sentido de existir é impessoal. O auxiliar da locução também fica no singular.'],
  ['conectivos','“Marta atualizou o formulário para que o público o localizasse.” A última oração expressa','a finalidade da atualização.',['o instante da atualização.','uma causa anterior.','uma consequência já confirmada.','a hipótese de cancelar o formulário.'],'A locução para que indica o objetivo. A frase não afirma que o público já encontrou o formulário.'],
  ['tjGramatica','Qual reescrita mantém a concordância de “Chegaram ao setor os documentos faltantes”?','Os documentos faltantes chegaram ao setor.',['Chegou os documentos faltantes ao setor.','Foi entregue ao setor os documentos.','Os documentos faltantes chegou ao setor.','Chegaram ao setores os documento faltante.'],'Os documentos é o sujeito plural, antes ou depois de chegar.'],
]

export const arithmeticItems: TrainingItem[] = [
  ['pmesNumeros','Uma associação recebeu 3/8 do total pela manhã e 1/4 à tarde. Que fração ainda falta receber?','3/8',['1/8','2/8','4/8','5/8'],'Converta 1/4 em 2/8. Foram recebidos 5/8 e restam 3/8.'],
  ['pmesNumeros','Dois avisos se repetem a cada 18 e 24 minutos. Saíram juntos às 8h. Qual a próxima coincidência?','9h12',['8h42','8h48','9h','9h24'],'O MMC de 18 e 24 é 72 minutos. Some 1h12 ao horário inicial.'],
  ['porcentagem','Uma compra de R$ 350 teve desconto de 12%. Qual foi o valor pago?','R$ 308',['R$ 300','R$ 312','R$ 322','R$ 338'],'O desconto corresponde a 42 reais (350 × 0,12). Subtraia 42 de 350.'],
  ['proporcao','Duas equipes repartem 132 tarefas na razão 5 para 6. Quantas cabem à primeira?','60',['48','54','66','72'],'Há 11 partes de 12 tarefas. A primeira equipe recebe 5 × 12.'],
  ['pmesNumeros','A média dos cinco primeiros dias foi 16 atendimentos. No sexto houve 28. Qual a nova média?','18',['16','17','20','22'],'O primeiro total foi 80. Some 28 e divida 108 por seis.'],
  ['pmesProblemas','Dois ingressos inteiros e um de meia somam R$ 90. Quanto custa um inteiro se a meia vale metade do preço?','R$ 36',['R$ 30','R$ 32','R$ 40','R$ 45'],'O total equivale a 2,5 inteiros. O preço é 90 ÷ 2,5.'],
  ['pmesProblemas','Uma gráfica vendeu 18 produtos de R$ 4 e R$ 7, arrecadando R$ 96. Quantos custaram R$ 7?','8',['6','7','9','10'],'Ao supor todos de R$ 4, obtém-se 72. A diferença de 24 exige oito itens com acréscimo de R$ 3.'],
  ['pmesGeometria','Uma pista retangular mede 62 m por 28 m. Quantos metros são percorridos em três voltas completas?','540 m',['270 m','360 m','510 m','720 m'],'Cada volta mede 2 × (62 + 28) = 180 m. Três voltas somam 540 m.'],
  ['pmesGeometria','Um reservatório retangular de 40 cm por 30 cm contém água até 25 cm de altura. Quantos litros há dentro?','30 L',['3 L','12 L','25 L','300 L'],'O volume é 30.000 cm³. Cada litro corresponde a 1.000 cm³.'],
  ['pmesGeometria','Uma escada forma um triângulo retângulo com a parede. Seu pé está a 9 m e o topo a 12 m do chão. Qual o comprimento?','15 m',['13 m','17 m','19 m','21 m'],'O quadrado do comprimento é 81 + 144 = 225. A raiz é 15.'],
  ['proporcao','Um arquivo de 54 páginas é digitalizado em 18 minutos. Ao mesmo ritmo, quanto tempo leva um de 75 páginas?','25 min',['20 min','22 min','24 min','27 min'],'Digitalizam-se três páginas por minuto. Assim, 75 ÷ 3 = 25.'],
  ['porcentagem','Uma turma de 25 alunos passou a ter 30. Qual foi o aumento percentual?','20%',['5%','16%','25%','30%'],'O aumento de cinco deve ser dividido pelo valor inicial. 5 ÷ 25 = 0,2.'],
  ['pmesNumeros','O painel mostra 41 atendimentos na segunda, 39 na terça, 50 na quarta e 34 na quinta. Quantos, em média, por dia?','41',['39','40','42','44'],'O total é 164 e são quatro dias. A média é 41.'],
  ['pmesGeometria','Para cobrir 18 m², serão usadas placas de 0,5 m². Compram-se ainda 4 placas de reserva. Quantas devem ser compradas?','40',['32','36','42','44'],'São 18 ÷ 0,5 = 36 placas de cobertura e 4 de reserva.'],
  ['pmesProblemas','Uma viagem de 172 km durou 2h09. Quantos quilômetros faltariam após a primeira hora a velocidade constante de 80 km/h?','92 km',['80 km','86 km','100 km','108 km'],'Após uma hora, percorrem-se 80 km. Restam 172 − 80 = 92 km.'],
]

export const officeItems: TrainingItem[] = [
  ['pmesInformatica','No Windows, que ação permite selecionar itens separados na mesma janela de arquivos antes de copiá-los?','Manter Ctrl pressionado e clicar nos itens.',['Pressionar Alt + F4.','Usar Ctrl + Z em cada item.','Pressionar Shift + Delete.','Acionar F2 em cada item.'],'Ctrl permite adicionar ou remover itens de uma seleção descontínua. Shift seleciona um intervalo adjacente.'],
  ['pmesOffice','No Word, como manter um título junto ao primeiro parágrafo quando há mudança de página?','Ativar Manter com o próximo na formatação do título.',['Desativar a revisão ortográfica.','Aplicar quebra de seção logo após o título.','Transformar todo o corpo em cabeçalho.','Ativar numeração de linhas.'],'A opção de parágrafo impede que o título fique isolado no final da página.'],
  ['pmesOffice','No Excel, a fórmula =B3*$F$2 foi copiada uma linha abaixo. Como passa a ser exibida?','=B4*$F$2',['=B3*$F$2','=B4*$F$3','=C3*$F$2','=B3*$G$2'],'B3 é relativa e acompanha a linha. Os cifrões fixam a coluna F e a linha 2.'],
  ['pmesOffice','Qual recurso do PowerPoint é adequado para alterar o efeito exibido entre o segundo e o terceiro slide?','Transições',['Comentários','Animações aplicadas aos objetos','Classificação de planilhas','Verificação ortográfica'],'A transição é aplicada na passagem entre slides. A animação atua em elementos de um slide.'],
  ['pmesColaboracao','Um servidor precisa compartilhar um arquivo para consulta, com acesso restrito a duas pessoas. Qual ajuste atende ao pedido?','Compartilhar com os dois destinatários e conceder permissão de visualização.',['Publicar o link para qualquer pessoa.','Permitir edição para todo o domínio.','Informar somente o nome do arquivo.','Colocar o documento em uma pasta pública.'],'O compartilhamento é limitado por identidade e a visualização evita alterações não pretendidas.'],
  ['planilhas','Qual fórmula conta, no Excel em português, quantas células de C2:C30 contêm o texto Pendente?','=CONT.SE(C2:C30;"Pendente")',['=SOMA(C2:C30)','=MÉDIA(C2:C30)','=MÁXIMO(C2:C30)','=CONT.NÚM(C2:C30)'],'CONT.SE compara o conteúdo de cada célula com o critério e conta as correspondências.'],
  ['sjpInfo','Um arquivo enviado por terceiros requer habilitar macros. Qual é a conduta mais segura?','Confirmar origem e necessidade por canal conhecido antes de habilitar.',['Habilitar toda macro por padrão.','Enviar a própria senha para o remetente.','Desativar a proteção do computador.','Mover para a área de trabalho e habilitar.'],'Macros executam comandos. Valide a origem e a necessidade por um canal independente e mantenha as proteções.'],
  ['tjFerramentas','Qual aplicativo Microsoft 365 organiza anotações em blocos, seções e páginas?','OneNote',['Excel','Outlook','PowerPoint','Planner'],'OneNote oferece blocos de anotações divididos em seções e páginas, inclusive com colaboração quando compartilhados.'],
  ['tjFerramentas','Qual recurso permite verificar numa biblioteca do SharePoint o conteúdo do documento antes de uma alteração recente?','Histórico de versões',['Lixeira do Windows da máquina local','Campo Cco de e-mail','Modo de apresentação','Filtro de contatos'],'O histórico da biblioteca mantém versões conforme a configuração e permite consultar estados anteriores.'],
]
