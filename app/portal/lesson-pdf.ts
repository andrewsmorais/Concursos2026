import { jsPDF } from 'jspdf'
import { createElement, createRef } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import MindMap from './mind-map'
import { bookReferences, chapterReferences, type Edition } from '../../lib/study-library'
import { lessons, type Lesson } from '../../lib/visual-lessons'
import { workedExamples } from '../../lib/worked-examples'

export type Layout = 'a4' | 'cards' | 'caderno'

async function renderDiagram(node: SVGSVGElement) {
  const svg = node.cloneNode(true) as SVGSVGElement
  svg.setAttribute('width', '2700')
  svg.setAttribute('height', '1060')
  svg.querySelectorAll('rect').forEach(el => el.setAttribute('opacity', '0'))
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }))
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = 2700
    canvas.height = 1060
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0)
    return canvas.toDataURL('image/jpeg', 0.96)
  } finally { URL.revokeObjectURL(url) }
}

async function chapter(pdf: jsPDF, lesson: Lesson, layout: Layout, svg: SVGSVGElement) {
  const navy = '#10224a'
  const colors = ['#467614','#bb4d00','#b6236c','#773c9b','#08739c','#996400']
  const clean = (text: string) => text.replaceAll('₂','2').replaceAll('−','-')
  function write(str: string, x: number, y: number, width: number, size = 11, bold = false, color = navy) {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal').setTextColor(color).setFontSize(size)
    const lines = pdf.splitTextToSize(clean(str), width) as string[]
    pdf.text(lines, x, y, { lineHeightFactor: 1.32 })
    return y + lines.length * size * .47
  }
  function start(title: string) {
    write('TRILHA DA PROVA   /   ' + lesson.subject.toUpperCase(), 17, 15, 176, 10, true, '#3949bf')
    const font = title.length>49 ? 15 : title.length>35 ? 18 : 23
    write(title, 17, title.length>35 ? 24 : 29, 176, font, true)
    pdf.setDrawColor('#cdd6ed').line(17, 35, 193, 35)
    if (lesson.source) {
      write(lesson.source[0], 17, 288, 166, 9, false, '#3949bf')
      if (lesson.source[1]) pdf.link(17, 283, 155, 7, { url: lesson.source[1] })
    }
    write(String(pdf.getNumberOfPages()), 189, 288, 10, 9)
  }
  const notes = (y: number) => {
    write('Minhas anotações', 17, y + 4, 176, 12, true)
    for (let line = y + 14; line <= 279; line += 8) pdf.setDrawColor('#cdd6ed').line(17, line, 193, line)
  }
  const paragraph = (i: number, y: number) => {
    const [title, , body] = lesson.branches[i]
    const next = write((i+1) + '. ' + title, 17, y, 175, 13, true, colors[i])
    return write(body, 17, next + 1, 175) + 5
  }
  if (layout === 'cards') {
    const cards = [...lesson.branches, ['Desafio', [], lesson.exercise[0]], ['Resposta', [], lesson.exercise[1]]] as Lesson['branches']
    cards.forEach(([title, words, body], i) => {
      if (i === 4) pdf.addPage()
      const x = 15 + i % 2 * 93, y = 14 + Math.floor(i % 4 / 2) * 135
      const color = colors[i] ?? navy
      pdf.setDrawColor('#9ca7bd').setLineDashPattern([1.4, 1], 0).rect(x - 3, y - 3, 93, 135)
      pdf.setDrawColor(color).setLineDashPattern([], 0).roundedRect(x, y, 87, 129, 3, 3)
      write(lesson.title + '   /   ' + (i+1) + ' de 8', x+5, y+10, 78, 10, true, color)
      const cursor = write(title, x+5, y+25, 78, title.length>25 ? 13 : 16, true)
      const next = write(words.join('  /  '), x+5, cursor+2, 77, 10, true, color)
      write(body, x+5, next+6, 76, 11)
      write('TRILHA DA PROVA', x+5, y+122, 75, 8, true, color)
    })
  } else {
    start(lesson.title)
    write(lesson.intro, 17, 44, 175)
    pdf.addImage(await renderDiagram(svg), 'JPEG', 10, 58, 190, 74.6)
    write(lesson.tip, 17, 145, 175, 12, true, '#126241')
    write('Teste de memória', 17, 173, 175, 14, true)
    write(lesson.exercise[0], 17, 182, 175)
    notes(201)
    const perPage = layout === 'a4' ? 6 : 2
    for (let i = 0; i < 6; i += perPage) {
      pdf.addPage()
      start(lesson.title + '  /  Leitura')
      let cursor = 48
      for (let j = i; j < i + perPage; j++) cursor = paragraph(j, cursor)
      if (i + perPage === 6) cursor = write('Resposta. ' + lesson.exercise[1], 17, cursor+3, 175, 11, true, '#126241') + 6
      if (layout === 'caderno') notes(cursor)
    }
  }
}

// Render one map at a time, without switching the student's chapter or mounting a second reader.
export async function downloadBook(edition: Edition, ids: string[], layout: Layout, program: string[], full: boolean, role: string) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true })
  pdf.setProperties({ title: edition.title, author: 'Trilha da Prova' })
  const navy = '#122555', blue = '#404ac4'
  const portalEdition = edition.source.url.startsWith('/editais/')
  const referenceLink = (url?: string) => !portalEdition ? url
    : url?.startsWith('/editais/') ? window.location.origin + url : undefined
  let y = 0
  function heading(title: string) {
    pdf.setFillColor(navy).rect(0,0,210,44,'F')
    pdf.setTextColor('#b9cfff').setFont('helvetica','bold').setFontSize(10).text('TRILHA DA PROVA    /    APOSTILA DIGITAL',17,15)
    pdf.setFontSize(19).setTextColor('#ffffff').text(pdf.splitTextToSize(title,176),17,29)
    y = 56
  }
  function line(str: string, url?: string, page?: number) {
    const lines: string[] = pdf.setFont('helvetica','normal').setFontSize(11).splitTextToSize(str,170)
    if (y + lines.length * 5 > 280) {pdf.addPage(); heading('Continuação')}
    pdf.setFont('helvetica','normal').setFontSize(11).setTextColor(url || page ? blue : navy)
    pdf.text(lines,17,y,{lineHeightFactor:1.24})
    const href = referenceLink(url)
    if (href || page) pdf.link(17,y-4,175,lines.length*5,href ? {url:href} : {pageNumber:page!})
    y += lines.length * 5 + 4
  }
  if (full) {
    heading(edition.title)
    line(role || edition.subtitle)
    line('Seleção de apoio. Confira o conteúdo integral no documento oficial.')
    line(edition.source.label,edition.source.url)
    y += 6
    pdf.setFont('helvetica','bold').setFontSize(16).setTextColor(navy).text('Sumário',17,y)
    y += 11
    ids.forEach((id,i) => {
      const page = 2 + i * 2
      const lesson = lessons[id]
      line(String(i+1).padStart(2,'0') + '    ' + lesson.subject + '   /   ' + lesson.title + '    ·    pág. ' + page,undefined,page)
    })
    line('Os exercícios e as explicações são autorais. Os links levam aos documentos de referência.')
    line('Ao final, consulte os assuntos e os links de estudo. Os arquivos externos exigem internet.')
  }
  for (const id of ids) {
    if (full) pdf.addPage()
    const root = createRoot(document.createElement('div'))
    const svgRef = createRef<SVGSVGElement>()
    try {
      flushSync(() => root.render(createElement(MindMap,{id,lesson:lessons[id],svgRef})))
      const lesson = lessons[id]
      const references = chapterReferences(edition,id)
      const ref = references.find(item=>item.url===lesson.source?.[1]) ?? references[0]
      await chapter(pdf,ref ? { ...lesson,source:[ref.label,referenceLink(ref.url) ?? ''] } : lesson,layout,svgRef.current!)
    } finally { root.unmount() }
  }
  if (edition.contest && layout !== 'cards') {
    for (const id of ids) {
      const worked = workedExamples[id]
      if (!worked) continue
      pdf.addPage()
      heading('Exemplo resolvido')
      line(lessons[id].title)
      line(worked.prompt)
      worked.steps.forEach((step,i)=>line(`${i+1}. ${step}`))
      line(worked.takeaway)
    }
  }
  if (full) {
    if (program.length) {
      pdf.addPage()
      heading('Roteiro de revisão')
      for (const topic of program) line(topic)
    }
    pdf.addPage()
    heading('Provas e referências')
    line(portalEdition ? 'Os editais e documentos do acervo podem ser lidos no portal.' : 'Clique no material desejado. As provas de outros órgãos servem para treino.')
    for (const id of ids) {
      for (const ref of chapterReferences(edition,id).slice(1)) line(ref.label,ref.url)
      const source = lessons[id].source
      if (source) line(source[0],source[1])
    }
    for (const file of bookReferences(edition.scope !== 'enem', edition.contest)) line(file.label,file.url)
  }
  pdf.save('trilha-' + (full ? edition.scope.replace(':','-') : ids[0] + '-' + layout) + '.pdf')
}
