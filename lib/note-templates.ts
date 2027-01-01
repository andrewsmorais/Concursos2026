import type { JSONContent } from '@tiptap/core'
import type { PageContent } from './note-pages'

function paragraph(text: string): JSONContent {
  return { type: 'paragraph', content: text ? [{ type: 'text', text }] : [] }
}
function heading(text: string): JSONContent {
  return { ...paragraph(text), type: 'heading', attrs: { level: 2 } }
}
function tasks(...items: string[]): JSONContent {
  return { type: 'taskList', content: items.map(text => ({
    type: 'taskItem', attrs: { checked: false }, content: [paragraph(text)],
  })) }
}
function table(headers: string[], rows: string[][]): JSONContent {
  return { type: 'table', content: [headers, ...rows].map((row, i) => ({
    type: 'tableRow', content: row.map(text => ({
      type: i ? 'tableCell' : 'tableHeader', content: [paragraph(text)],
    })),
  })) }
}

type Template = {
  title: string
  description: string
  icon: NonNullable<PageContent['icon']>
  template: NonNullable<PageContent['template']>
  content: () => JSONContent[]
}

export const noteTemplates = {
  lesson: {
    title: 'Resumo de aula', description: 'Conceitos, exemplos e dúvidas', icon: 'livro', template: 'lined',
    content: () => [
      heading('Ideia principal'), paragraph('O que aprendi hoje?'),
      heading('Conceitos-chave'), paragraph('Explique com suas palavras.'),
      heading('Exemplo resolvido'), paragraph('Registre o raciocínio passo a passo.'),
      heading('Para revisar'), tasks('Esclarecer uma dúvida', 'Resolver uma questão sem consultar o resumo'),
    ],
  },
  cornell: {
    title: 'Método Cornell', description: 'Perguntas, anotações e síntese', icon: 'ideia', template: 'blank',
    content: () => [
      paragraph('Disciplina e data'), table(['Perguntas', 'Anotações'], [
        ['Qual é a ideia central?', ''], ['Como aplicar?', ''], ['Qual é a exceção?', ''],
      ]), heading('Síntese'), paragraph('Cubra a coluna da direita e responda de memória.'),
    ],
  },
  week: {
    title: 'Plano da semana', description: 'Uma tarefa por dia e balanço', icon: 'meta', template: 'blank',
    content: () => [
      heading('Meta da semana'), paragraph('Qual resultado quero alcançar?'), heading('Sessões de estudo'),
      tasks('Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo'),
      heading('Balanço'), paragraph('O que fica para a próxima semana?'),
    ],
  },
  practice: {
    title: 'Revisão de questões', description: 'Raciocínio, solução e nova tentativa', icon: 'revisao', template: 'grid',
    content: () => [
      paragraph('Prova, disciplina e número da questão'), heading('Minha tentativa'), paragraph('Como cheguei à resposta?'),
      heading('Solução comentada'), paragraph('Em qual passo preciso prestar mais atenção?'),
      heading('Próxima revisão'), tasks('Refazer a questão', 'Explicar a solução sem consultar o gabarito'),
    ],
  },
  essay: {
    title: 'Roteiro de redação', description: 'Tese, argumentos e conclusão', icon: 'ideia', template: 'margin',
    content: () => [
      heading('Tema e tese'), paragraph('Qual posição vou defender?'),
      heading('Primeiro argumento'), paragraph('Ideia, evidência e relação com a tese.'),
      heading('Segundo argumento'), paragraph('Que outro aspecto complementa o primeiro?'),
      heading('Conclusão'), paragraph('Retome a tese e confira o que a proposta exige.'),
    ],
  },
  reading: {
    title: 'Ficha de leitura', description: 'Fonte, trechos e interpretação', icon: 'livro', template: 'dots',
    content: () => [
      paragraph('Obra, autor e capítulo'), heading('Trechos selecionados'),
      table(['Página', 'Trecho'], [['', ''], ['', '']]),
      heading('Minha interpretação'), paragraph('Que relação existe com o que já estudei?'),
      heading('Perguntas em aberto'), paragraph('O que quero investigar?'),
    ],
  },
} satisfies Record<string, Template>

export type NoteTemplate = keyof typeof noteTemplates

function textOf(node: JSONContent): string {
  return node.text ?? node.content?.map(textOf).join(node.type === 'tableRow' ? ' | ' : '\n') ?? ''
}

// Build a fresh Tiptap document for each page, without modifying any existing notes.
export function templateContent(id: NoteTemplate): PageContent {
  const { title, icon, template, content } = noteTemplates[id]
  const doc = { type: 'doc', content: content() }
  return { title, icon, template, blocks: [{ id: 'first', kind: 'p', text: textOf(doc), doc }] }
}
