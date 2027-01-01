import type { ReactNode } from 'react'
import Link from 'next/link'
import { plan } from '../../lib/public-site'
import { subscriptionPlans } from '../../lib/subscription-plans'

export const supportEmail = 'suporte@trilhadaprova.com.br'
export const institutionalLinks = [
  { slug: 'sobre-nos', label: 'Sobre nós' },
  { slug: 'privacidade', label: 'Política de privacidade' },
  { slug: 'termos-de-uso', label: 'Termos de uso' },
  { slug: 'reembolso', label: 'Cancelamento e reembolso' },
  { slug: 'pagamentos', label: 'Meios de pagamento' },
  { slug: 'cookies', label: 'Política de cookies' },
] as const

type Slug = (typeof institutionalLinks)[number]['slug']
type Topic = { title: string; content: ReactNode }
type InstitutionalPage = { intro: string; topics: Topic[] }
const contact = <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
const consumerCode = <a href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm">Código de Defesa do Consumidor</a>
const commerceDecree = <a href="https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm">Decreto nº 7.962/2013</a>
const lgpd = <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">Lei Geral de Proteção de Dados Pessoais</a>

export const institutionalContent: Record<Slug, InstitutionalPage> = {
  'sobre-nos': {
    intro: 'A Trilha da Prova é um projeto independente para quem estuda para o Enem ou para concursos públicos.',
    topics: [
      { title: 'Como o portal ajuda', content: <p>Você pode consultar datas e fontes de editais, praticar com simulados, acompanhar os resultados dos seus treinos e guardar versões de redação para revisar ou imprimir.</p> },
      { title: 'Quem está por trás do projeto', content: <p>A Trilha da Prova é uma iniciativa independente. A apresentação do fundador e a história do projeto serão publicadas neste espaço.</p> },
      { title: 'Editais, inscrições e correções', content: <p>O portal oferece apoio ao estudo. Inscrições, taxas de inscrição, datas oficiais e resultados são administrados pelo Inep, pelos órgãos responsáveis ou pelas bancas. Consulte o edital e suas retificações antes de tomar decisões. O feedback do portal é pedagógico e estimado. A aprovação depende das regras e dos resultados oficiais.</p> },
      { title: 'Fale com a Trilha da Prova', content: <p>Use {contact} para tirar dúvidas ou indicar uma informação de edital que precisa ser atualizada.</p> },
    ],
  },
  privacidade: {
    intro: 'Este aviso descreve como a prévia do portal lida com rascunhos, simulados e revisões solicitadas com IA.',
    topics: [
      { title: 'Acesso e dados no navegador', content: <p>O Supabase autentica sua conta e sincroniza perfil, foto opcional, planos, simulados, capítulos estudados, agenda, textos e registros de revisão já salvos. Ele também registra o período de teste e a situação da assinatura. O navegador mantém uma cópia local. Em Configurações, você pode limpar os campos pessoais do perfil. Sem conta, os estudos ficam só no navegador. Evite aparelhos compartilhados e aguarde a sincronização antes de sair.</p> },
      { title: 'Quando você solicita análise com IA', content: <p>A ajuda de navegação e vagas é local. Ao escolher Explicar com IA na Lumi, enviamos a pergunta e, quando aplicável, uma referência da apostila à NVIDIA. O registro de consumo inclui data, atividade, provedor, modelo, tokens e estimativa de custo disponível. Ele não inclui o texto ou a foto do aluno. Ao pedir ajuda na apostila, a NVIDIA recebe o trecho escolhido e o contexto do capítulo. Na revisão, a NVIDIA recebe a justificativa da questão ou, no plano de estudo, um resumo de resultados por tema, tempo disponível e órgão escolhido. Na redação, a folha manuscrita fica salva neste navegador. Ao pedir a leitura, você envia uma imagem dos traços à Anthropic (Claude). Ao solicitar a correção da Corujinha, enviamos à Anthropic o tema e o texto digitado ou a transcrição conferida. A revisão adicional da OpenAI, quando disponível, só recebe o tema e o texto se você a solicitar. As versões guardadas em texto podem ser sincronizadas com sua conta. A finalidade é gerar orientação pedagógica. Use textos de teste sem dados pessoais nesta prévia. Os sites das bancas e do Inep seguem suas próprias políticas.</p> },
      { title: 'Checagem ortográfica', content: <p>Ao pedir a checagem de português, a redação é processada pelo servidor da Trilha da Prova com o dicionário VERO. A consulta ortográfica funciona sem enviar o texto aos provedores de IA.</p> },
      { title: 'Atendimento e direitos', content: <p>Se escrever para {contact}, usaremos seu e-mail e o conteúdo enviado para atender à solicitação. Pelo mesmo canal, você pode pedir confirmação de tratamento, acesso, correção, informações sobre compartilhamento e, quando aplicável, eliminação, bloqueio, portabilidade ou revogação de consentimento, conforme a {lgpd}.</p> },
    ],
  },
  'termos-de-uso': {
    intro: 'Estes termos descrevem o uso da prévia de estudos da Trilha da Prova.',
    topics: [
      { title: 'Uso do portal', content: <p>Use os materiais e as ferramentas para estudo pessoal. Respeite os direitos sobre provas, materiais e demais conteúdos. Envie somente textos próprios ou que você tenha autorização para usar.</p> },
      { title: 'Estudo e informações oficiais', content: <p>O portal auxilia na preparação e não participa da organização das provas. Datas, salários, vagas e demais informações da agenda podem mudar. O edital, suas retificações e os canais do organizador são as referências para inscrição e resultados. A nota estimada ou a orientação de IA pode conter erros e não substitui uma avaliação oficial. Esses limites não afastam os direitos previstos na legislação de consumo.</p> },
      { title: 'Planos e atendimento', content: <p>A prévia não realiza contratação nem cobrança. Consulte a página de <Link href="/institucional/pagamentos">meios de pagamento</Link> para conhecer o plano previsto e use {contact} para dúvidas ou problemas no portal.</p> },
    ],
  },
  reembolso: {
    intro: 'A prévia atual não cobra assinaturas. Estas orientações descrevem como serão tratados os pedidos quando a contratação online estiver disponível.',
    topics: [
      { title: 'Direito de arrependimento', content: <p>Nas contratações à distância, você pode desistir em até sete dias, contados da assinatura do contrato ou do recebimento do serviço, conforme o caso. Se exercer esse direito, os valores pagos devem ser devolvidos sem ônus, nos termos do art. 49 do {consumerCode} e do {commerceDecree}.</p> },
      { title: 'Como solicitar', content: <p>Use o próprio canal de contratação quando disponível ou escreva para {contact}. Informe o e-mail usado na compra e, se tiver, o identificador do pagamento. O pedido de arrependimento deve ter confirmação de recebimento imediata e ser comunicado ao responsável pelo pagamento para impedir o lançamento ou providenciar o estorno, conforme o {commerceDecree}.</p> },
      { title: 'Cancelar a renovação ou contestar uma cobrança', content: <p>Para impedir novas renovações, solicite o cancelamento pelo canal indicado na contratação. Se identificar cobrança indevida ou problema com o serviço, informe o atendimento. Os direitos previstos no {consumerCode} continuam aplicáveis, inclusive fora do prazo de arrependimento quando for o caso.</p> },
    ],
  },
  pagamentos: {
    intro: 'Consulte os preços, o período gratuito e as condições da assinatura.',
    topics: [
      { title: 'Planos previstos', content: <p>O plano mensal é de {subscriptionPlans.mensal.price} por mês e o anual, de {subscriptionPlans.anual.price} por ano. São {plan.trialDays} dias gratuitos sem cartão. Depois do teste, a assinatura depende de uma contratação pelo usuário.</p> },
      { title: 'Meios de pagamento', content: <p>Após o teste gratuito, você pode contratar uma assinatura mensal ou anual com cartão no checkout do Asaas. Você pode cancelar as próximas renovações em Assinatura.</p> },
      { title: 'Cobranças e cancelamento', content: <p>Confira a <Link href="/institucional/reembolso">política de cancelamento e reembolso</Link>. Para dúvidas sobre pagamento, escreva para {contact}. Nunca envie senha, número completo de cartão ou código de segurança pelo atendimento.</p> },
    ],
  },
  cookies: {
    intro: 'O portal usa armazenamento local e, para quem entra com conta, sincronização no Supabase.',
    topics: [
      { title: 'Armazenamento do portal', content: <p>O armazenamento local é usado para manter trilha, tentativas, rascunhos e versões de redação entre visitas no mesmo navegador. Essa função é diferente de um cookie, ainda que ambas usem recursos do navegador.</p> },
      { title: 'Cookies de sessão', content: <p>Ao fazer login, o portal usa cookies necessários para manter a sessão. Você pode sair pelo cabeçalho do portal.</p> },
      { title: 'Medição, publicidade e sites externos', content: <p>Não usamos rastreadores de publicidade nesta prévia. O painel interno resume o uso do portal, as assinaturas e os custos de IA. Ao abrir os links do Inep, de um órgão ou de uma banca, as práticas daquele site passam a valer. Se forem adicionadas tecnologias de medição ou publicidade ao portal, este aviso será atualizado e serão oferecidas as escolhas aplicáveis.</p> },
      { title: 'Como gerenciar os dados do site', content: <p>Você pode limpar os dados da Trilha da Prova nas configurações do navegador. Isso remove o histórico e os rascunhos salvos no dispositivo. Para entender como sites devem informar o uso dessas tecnologias, consulte o <a href="https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf">guia de cookies da ANPD</a>.</p> },
    ],
  },
}
