import { courseQuizzes } from './courses/editions'
import type { ExamSubject } from './exam-history'
import type { Question } from './study'
import { lessons } from './visual-lessons'
import { enemExtraQuestions } from './enem-lessons-extra'
import { seapLessons } from './seap-lessons'
import { seapObjective } from './seap-simulation'
import { linkedChapterQuestions } from './linked-lessons'
import { sjpLessons } from './sjp-lessons'
import { sjpObjective } from './sjp-simulation'
import { seducLessons, seducObjective } from './seduc-study'

// Keep the IDs and alternatives stable for saved attempts and scheduled reviews.
function quiz(chapter: string, subject: ExamSubject, options: string[], answer: number, context = ''): Question {
  const lesson = lessons[chapter]
  return {
    chapter, subject, id:'book-v1-' + chapter, options, result:options[answer],
    prompt:context + lesson.exercise[0], explanation:lesson.exercise[1], tip:lesson.tip,
  }
}

export const chapterQuestions = [
  ...courseQuizzes,
  ...enemExtraQuestions,
  ...linkedChapterQuestions(seapObjective,seapLessons),
  ...linkedChapterQuestions(sjpObjective,sjpLessons),
  ...linkedChapterQuestions(seducObjective,seducLessons),
  quiz('pmesPortugues','portugues',['Encontrei','Não','Arquivo','Eu'],1),
  quiz('pmesProblemas','matematica',['8 alunos','12 alunos','15 alunos','18 alunos'],2),
  quiz('pmesGeografiaTerritorio','geografia',['Cobrir canteiros com concreto.','Compactar o solo dos jardins.','Aumentar o declive da rua.','Aumentar a área de solo permeável.'],3),
  quiz('pmesOffice','informatica',['Quebra de seção','Quebra de linha','Nota de rodapé','Estilo de título'],0),
  quiz('pmesColaboracao','informatica',['Proprietário','Editor','Leitor','Administrador'],2),
  quiz('pmesSic','administracao',['Não, todo o documento deve ser negado.','Sim, com ocultação do trecho legalmente protegido.','Sim, desde que o trecho protegido também seja exibido.','Não, pois acesso parcial só existe em pedido judicial.'],1),
  quiz('atualidadesPanorama2026','atualidades',['0,22 ponto percentual','0,50 ponto percentual','2,2 pontos percentuais','22 pontos percentuais'],0),
  quiz('tjCorrecao','direito',['5 dias','10 dias','30 dias','15 dias'],3),
  quiz('tjOficioAtos','direito',['A expedição','A juntada','A remessa','A distribuição'],1),
  quiz('tjEletronico','direito',['O magistrado do feito','O oficial de justiça','O advogado ou procurador que apresenta a petição','O distribuidor'],2),
  quiz('tjOficioCriminal','direito',['O alvará','O edital','O mandado de prisão','A carta precatória'],3),
  quiz('tjCarreiraRegimento','direito',['Muda de nível e de referência.','Muda de grau dentro do mesmo nível e referência.','Muda de cargo, sem mudar de grau.','Muda de referência, sem mudar de nível.'],1),
  quiz('tjCumprimento','direito',['O autor, em qualquer situação.','O réu, que alega o fato extintivo.','O juiz, por iniciativa própria.','O oficial de justiça.'],1),
  quiz('tjEstatutoProcesso','direito',['Exercício','Nomeação','Posse','Inscrição'],0),
  quiz('tjMatematicaEquacoes','matematica',['6,5','7','7,25','7,5'],3),
  quiz('tjFerramentas','informatica',['Word','OneNote','PowerPoint','Excel'],1),
  quiz('tjDeducoes','logica',['Nenhum auto foi revisado.','Cada auto foi revisado uma única vez.','Pelo menos um auto não foi revisado.','Pelo menos um auto foi revisado.'],2),
  quiz('tjLbiTrabalho','atualidades',['Sim, a partir do primeiro pagamento.','Sim, após o término da experiência.','Sim, mas só no setor público.','Não, a seleção e o recrutamento também são abrangidos.'],3),
  quiz('tjPrazosCiveis','direito',['Sim, em qualquer processo.','Sim, se o prazo superar cinco dias.','Não, o art. 229 exclui os autos eletrônicos.','Não, salvo se o prazo coincidir com sábado.'],2),
  quiz('pmesNumeros','matematica',['8 dias','12 dias','24 dias','96 dias'],2),
  quiz('pmesGeometria','matematica',['9 litros','12 litros','18 litros','24 litros'],3),
  quiz('pmesHistoriaGeral','historia',['Guerra Fria','Primeira Guerra Mundial','Era Napoleônica','Período entreguerras'],0),
  quiz('pmesHistoriaBrasil','historia',['1891','1934','1946','1967'],2),
  quiz('pmesGeografia','geografia',['−450 pessoas','+450 pessoas','+950 pessoas','+2.350 pessoas'],1),
  quiz('pmesAtualidades','atualidades',['0,2','1','6','20'],1),
  quiz('pmesInformatica','informatica',['Animação','Guia','Régua','Transição'],3),
  quiz('pmesConstituicao','administracao',['Habeas corpus','Habeas data','Mandado de injunção','Ação popular'],0),
  quiz('pmesPaulista','administracao',['Autotutela','Motivação','Continuidade','Especialidade'],1),
  quiz('pmesLai','administracao',['Sim, em todo caso.','Sim, para pessoas físicas.','Não, a LAI veda a exigência.','Sim, em pedidos por escrito.'],2),
  quiz('tjRecursosCiveis','direito',['Apelação','Agravo interno','Embargos de declaração','Agravo de instrumento'],2),
  quiz('tjRitosPenais','direito',['Apelação','Recurso em sentido estrito','Revisão criminal','Embargos de declaração'],1),
  quiz('tjFluxoCartorio','direito',['Certidão','Sentença','Petição inicial','Mandato'],0),
  quiz('tjTrabalhoDigital','direito',['Resolução 850/2021','Lei 10.261/1968','Lei 12.153/2009','Resolução 963/2025'],3),
  quiz('tjGramatica','portugues',['União da preposição a com o artigo a.','Marca de sujeito oculto.','Acento obrigatório antes de toda palavra feminina.','Marca de concordância verbal.'],0),
  quiz('tjPenal','direito',['Prometer','Receber','Exigir','Desviar'],2),
  quiz('tjProcessualPenal','direito',['Sim, em qualquer caso.','Não, a defesa técnica é obrigatória.','Sim, quando houver apenas uma testemunha.','Sim, desde que haja acusação escrita.'],1),
  quiz('tjProcessualCivil','direito',['Trânsito em julgado e liquidação.','Citação em cartório e prova técnica.','Concordância do réu e revelia.','Probabilidade do direito e perigo de dano ou risco ao resultado útil.'],3),
  quiz('tjJuizados','direito',['20 salários mínimos','40 salários mínimos','60 salários mínimos','120 salários mínimos'],2),
  quiz('tjConstitucional','direito',['Habeas corpus','Habeas data','Mandado de injunção','Ação popular'],0),
  quiz('tjAdministrativo','direito',['Culpa simples','Descuido em tese','Dolo','Responsabilidade objetiva'],2),
  quiz('tjCorregedoria','direito',['I, IV e V','II, III e XI','V, VI e VIII','VIII, X e XII'],1),
  quiz('tjMatematica','matematica',['R$ 24','R$ 60','R$ 102','R$ 120'],3),
  quiz('tjInformatica','informatica',['As duas coordenadas permanecem fixas.','Somente a coluna muda.','Somente a linha muda.','As duas coordenadas mudam.'],0),
  quiz('tjAtualidades','atualidades',['Sim, a lei vale só após a contratação.','Não, a proteção alcança recrutamento e contratação.','Sim, no emprego privado.','Sim, salvo trabalho voluntário.'],1),
  quiz('inclusao','direito',['Sim, em todos os atos.','Não, a lei preserva a plena capacidade civil.','Sim, até laudo em contrário.','Sim, sempre que houver apoio de acompanhante.'],1),
  quiz('processoCivil','direito',['Todos os dias corridos','Somente os dias úteis','Apenas os dias de expediente reduzido','Apenas as segundas-feiras'],1),
  quiz('processoPenal','direito',['Pode fazê-lo apenas de ofício.','Pode fazê-lo a pedido do investigado.','O CPP veda essa providência.','Pode fazê-lo depois de ouvir testemunhas.'],2),
  quiz('execucaoPenal','direito',['Assistência educacional','Assistência eleitoral','Assistência aduaneira','Assistência cambial'],0),
  quiz('acessoInformacao','direito',['Sim, em todo pedido.','Sim, se a informação for coletiva.','Sim, depois de 20 dias.','Não, a lei veda a exigência.'],3),
  quiz('evidencias','matematica',['A, com 12 por 100','B, com 15 por 100','A, com 20 por 100','Empate, com 27 por 100'],2),
  quiz('fotossintese','biologia',['Gás carbônico','Oxigênio molecular','Nitrogênio','Metano'],1),
  quiz('inferencia','portugues',['Sim, pois a fila era extensa.','Sim, pois ele tinha uma senha.','Não, só sabemos que ele saiu.','Sim, pois ele saiu imediatamente.'],2),
  quiz('conectivos','portugues',['Sim, expressa uma causa.','Sim, indica uma consequência.','Sim, traz uma condição obrigatória.','Não, indica concessão.'],3),
  quiz('tese','escrita',['O horário restrito','O longo deslocamento','A localização da biblioteca','A duração do trajeto'],0,'A tese afirma que horários restritos e longos deslocamentos dificultam o acesso às bibliotecas. '),
  quiz('porcentagem','matematica',['R$ 18','R$ 105','R$ 102','R$ 138'],2),
  quiz('proporcao','matematica',['15 minutos','5 minutos','10 minutos','30 minutos'],1),
  quiz('escala','geografia',['2 km','20 km','200 m','8 km'],0),
  quiz('fontes','historia',['Sim, a data garante continuidade.','Sim, uma imagem comprova a rotina.','Sim, se o fotógrafo era funcionário.','Não, é necessário comparar épocas.'],3),
  quiz('energia','fisica',['20 kWh','2 kWh','0,2 kWh','200 kWh'],1),
  quiz('solucoes','quimica',['3 g','30 g','12 g','120 g'],2),
  quiz('persuadir','filosofia',['Não, popularidade e custo são medidas distintas.','Sim, apoio implica menor gasto.','Sim, quando o público é grande.','Sim, se a votação for pública.'],0),
  quiz('mobilidade','sociologia',['Sim, basta uma família.','Sim, se o bairro estiver no centro.','Não, faltam dados representativos do conjunto.','Sim, renda e população são equivalentes.'],2),
  quiz('retrato','artes',['Oculta suas trajetórias.','Reconhece identidades individuais.','Elimina o contexto social.','Confirma a renda dos retratados.'],1),
  quiz('esporte','edfisica',['Sim, porque ambas competem.','Sim, porque o treino é individual.','Sim, pois o apoio substitui a técnica.','Não, valorizar um aspecto não elimina os outros.'],3),
  quiz('ingles','ingles',['A educação transforma pouca gente.','A relevância depende do impacto na vida das pessoas.','O autor questiona o valor da mudança.','O texto anuncia o horário de uma escola.'],1),
  quiz('espanhol','espanhol',['Empréstimo linguístico','Desaparecimento da língua','Proibição de um dialeto','Tradução literal de um texto'],0),
  quiz('artigo37','direito',['Eficiência','Publicidade','Impessoalidade','Economicidade'],2),
  quiz('oficio','oficio',['Verificar os itens quando possível.','Solicito a conferência da planilha de estoque anexa até 8 de junho.','Solicito providências urgentes sobre isso.','Queira verificar o assunto oportunamente.'],1),
  quiz('estoque','administracao',['8 caixas','24 caixas','18 caixas','32 caixas'],3),
  quiz('logica','logica',['23','33','10','43'],0,'Em uma turma de 40, 25 estudam Português, 18 estudam Matemática e 10 estudam ambas. '),
  quiz('planilhas','informatica',['=B4*$E$1','=C4*$E$1','=C4*$F$2','=C3*$E$1'],1),
]
