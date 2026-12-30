import { core as c } from './df-core'
import { health as h } from './df-health'
import { education as e } from './df-education'
import { court as t } from './trt-mt'
import { course } from './course-builder'
import { sesFile, seeFile, trtFile } from '../contest-documents'

export const trt = course('trt23-08','TRT-23 · Técnico Judiciário · Área Administrativa',trtFile,[
  ['Conhecimentos básicos',{
    sentido:[t.sentido,14,4],numeros:[t.numeros,14,4],inclusao:[t.inclusao,14,3],
    direitos:[t.direitos,14,2],acesso:[t.acesso,14,2],pessoas:[t.pessoas,14,2],info:[t.info,14,3],
  }],
  ['Conhecimentos específicos',{
    constituicao:[t.constituicao,18],atos:[t.atos,18],servidor:[t.servidor,18],gestao:[t.gestao,18],
    vinculo:[t.vinculo,18],contrato:[t.contrato,18],audiencia:[t.audiencia,18],recursos:[t.recursos,18],
  }],
],6)

export const see = course('seedf-73','SEEDF · Apoio administrativo',seeFile,[
  ['Conhecimentos básicos',{
    leitura:[c.leitura,69],norma:[c.norma,69],ride:[c.ride,69],mulheres:[c.mulheres,69],socorro:[c.socorro,69],escola:[e.escola,70],
  }],
  ['Conhecimentos complementares',{
    principios:[e.principios,71],estado:[c.estado,71],poderes:[e.poderes,71],controle:[e.controle,71],
    processo:[e.processo,71],decisao:[e.decisao,71],modelo:[c.modelo,72],valores:[e.valores,72],
  }],
  ['Conhecimentos específicos',{
    educacao:[e.educacao,72],protecao:[e.protecao,72],expediente:[e.expediente,88],arquivo:[e.arquivo,88],
    privacidade:[c.privacidade,88],bens:[c.bens,88],orcamento:[c.orcamento,88],compras:[c.compras,88],
    digital:[e.digital,88],execucao:[e.execucao,88],
  }],
],38,[8,12,16])

export const ses = course('ses-df-01','SES-DF · Administrador',sesFile,[
  ['Conhecimentos gerais',{
    leitura:[c.leitura,49],norma:[c.norma,49],ride:[c.ride,49],mulheres:[c.mulheres,49],socorro:[c.socorro,49],
    sus:[h.sus,50],aps:[h.aps,50],vigilancia:[h.vigilancia,50],politicas:[h.politicas,50],seguranca:[h.seguranca,51],
  }],
  ['Conhecimentos específicos',{
    modelo:[c.modelo,51],estrategia:[c.estrategia,51],ferramentas:[h.ferramentas,51],pessoas:[h.pessoas,51],
    qualidade:[h.qualidade,51],bens:[c.bens,51],orcamento:[c.orcamento,51],financas:[h.financas,51],
    estado:[c.estado,51],agentes:[c.agentes,51],compras:[c.compras,51],privacidade:[c.privacidade,52],
    riscos:[h.riscos,52],saudeGestao:[h.saudeGestao,52],
  }],
],36,[10,21])
export const courseLessons = {...trt.lessons,...see.lessons,...ses.lessons}
export const courseQuizzes = [...trt.quizzes,...see.quizzes,...ses.quizzes]
