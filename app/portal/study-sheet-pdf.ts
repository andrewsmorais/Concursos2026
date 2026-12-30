import { jsPDF } from 'jspdf'
import { chapterPractice } from '../../lib/study-map'
import { chapterReferences, type Edition } from '../../lib/study-library'
import { courseExamples } from '../../lib/courses/examples'
import { lessons } from '../../lib/visual-lessons'
import type { Question } from '../../lib/study'
import type { sjpHistoricalResult } from '../../lib/contest-booklets'
import { formatNumber, topicLabels } from '../../lib/study'

const ink = '#17244a'
const tones = ['#244d9b','#a33229','#16675e','#71500a','#65358c','#225a86']
const fills = ['#e8f0ff','#fff0e9','#e4f5eb','#fbefc8','#f0e7fb','#e5f2fb']
const letters = 'ABCDE'
const pdfText = (text:string) => text.replace(/[₂₃²³−]/g,char =>
  ({'₂':'2','₃':'3','²':'^2','³':'^3','−':'-'}[char] ?? char))

function wrap(pdf:jsPDF,text:string,width:number,size:number,bold=false) {
  pdf.setFont('helvetica',bold ? 'bold' : 'normal').setFontSize(size)
  return pdf.splitTextToSize(pdfText(text),width) as string[]
}

export function makeStudySheets(edition:Edition, ids:string[]) {
  const pdf = new jsPDF({unit:'mm',format:'a4',compress:true})
  ids.forEach((id,index) => {
    if (index) pdf.addPage()
    const lesson = lessons[id]
    const references = chapterReferences(edition,id)
    const ref = references.find(item=>item.url===lesson.source?.[1]) ?? references[0] ?? edition.source
    const title = wrap(pdf,lesson.title,174,21,true)
    const titleBottom = 34 + title.length * 8
    pdf.setFillColor('#fdf9ed').rect(0,0,210,297,'F')
    pdf.setFillColor('#132653').roundedRect(12,12,186,titleBottom-13,3,3,'F')
    pdf.setFont('helvetica','bold').setFontSize(10).setTextColor('#ffda6a').text(pdfText(lesson.subject),18,21)
    pdf.setFontSize(21).setTextColor('#ffffff').text(title,18,33,{lineHeightFactor:1.07})
    let y = titleBottom + 4
    let size = 10.5
    function paragraph(text:string,width:number,bold=false) {return wrap(pdf,text,width,size,bold)}
    const height = (lines:string[]) => lines.length * size * .44
    const intro = paragraph(lesson.intro,173,true)
    pdf.setFillColor('#ffecaa').roundedRect(12,y,186,height(intro)+7,2,2,'F')
    pdf.setTextColor('#332604').text(intro,17,y+5,{lineHeightFactor:1.15})
    y += height(intro)+11
    function panels() {
      return lesson.branches.map(([heading,words,body]) => {
        const title = paragraph(heading,50,true)
        const text = paragraph(body,50)
        const keywords = example ? [] : paragraph(words.join(' · '),50)
        return {title,text,keywords,height:height(title)+height(text)+height(keywords)+11}
      })
    }
    function footerEntries() {
      return [
        paragraph('Leve para a prova. '+lesson.tip,173),
        paragraph('Para fixar. '+lesson.exercise[0],173),
        paragraph('Explicação. '+lesson.exercise[1],173),
      ]
    }
    const example = courseExamples[id]
    const lines = example ? [example.prompt,...example.steps.map((step,i)=>(i+1)+'. '+step),example.takeaway]
      .map((text,i)=>wrap(pdf,text,174,10,i===0)) : []
    const space = example ? lines.reduce((sum,line)=>sum+line.length*4.4+2,15) : 0
    let tiles = panels()
    let footer = footerEntries()
    const bodyHeight = () => Math.max(...tiles.slice(0,3).map(t=>t.height)) + Math.max(...tiles.slice(3).map(t=>t.height))
      + footer.reduce((sum,lines)=>sum+height(lines)+6,0)+8
    while (y + bodyHeight()+space>279 && size>8) {size-=.5;tiles=panels();footer=footerEntries()}
    for(let i=0;i<6;i+=3) {
      const rowHeight = Math.max(...tiles.slice(i,i+3).map(t=>t.height))
      tiles.slice(i,i+3).forEach((tile,column) => {
        const x = 12 + column*63
        pdf.setFillColor(fills[i+column]).roundedRect(x,y,60,rowHeight,2,2,'F')
        pdf.setFont('helvetica','bold').setFontSize(size).setTextColor(tones[i+column]).text(tile.title,x+4,y+5)
        pdf.setFont('helvetica','normal').setTextColor(ink).text(tile.text,x+4,y+6+height(tile.title),{lineHeightFactor:1.15})
        pdf.setFontSize(size-.5).setTextColor(tones[i+column]).text(tile.keywords,x+4,y+7+height(tile.title)+height(tile.text))
      })
      y += rowHeight+4
    }
    for (const lines of footer) {
      if (y+height(lines)>281) { pdf.addPage(); y=15 }
      pdf.setFont('helvetica','normal').setFontSize(size).setTextColor(ink).text(lines,16,y+4,{lineHeightFactor:1.15})
      y += height(lines)+6
    }
    if (example) {
      if(y+space>282){pdf.addPage();y=14}
      pdf.setFillColor('#e8f0ff').roundedRect(12,y,186,space,2,2,'F')
      pdf.setFont('helvetica','bold').setFontSize(11).setTextColor(ink).text('Exemplo resolvido',17,y+6)
      y+=12
      lines.forEach((line,i)=>{
        pdf.setFont('helvetica',i===0?'bold':'normal').setFontSize(10).text(line,17,y,{lineHeightFactor:1.15})
        y+=line.length*4.4+2
      })
    }
    const label = pdfText(example ? ref.label+'    /    '+(index+1)+' de '+ids.length : ref.label).slice(0,105)
    pdf.setFontSize(8).setTextColor('#244d9b')
    if (ref.url.startsWith('/editais/')) pdf.text(label,14,288)
    else pdf.textWithLink(label,14,288,{url:ref.url})
  })
  return pdf
}

export function makePracticePaper(edition:Edition,ids:string[]) {
  return makeQuestionPaper(edition.title,chapterPractice(ids))
}

export function makeAnswerCard(title:string, questions:Question[], note?:string, pdf=new jsPDF({unit:'mm',format:'a4',compress:true})) {
  if(questions.length>52){
    for(let i=0;i<questions.length;i+=52) {
      if(i) pdf.addPage()
      makeAnswerCard(title,questions.slice(i,i+52).map((q,n)=>({...q,number:q.number??i+n+1})),note,pdf)
    }
    return pdf
  }
  const binary = questions[0]?.options.includes('Em branco')
  pdf.setFillColor(ink).rect(0,0,210,33,'F')
  pdf.setTextColor('#ffffff').setFont('helvetica','bold').setFontSize(17).text('Trilha da Prova   /   Cartão de respostas',15,15)
  pdf.setFont('helvetica','normal').setFontSize(11).text(title,15,25)
  pdf.setTextColor(ink).text('Nome _______________________________________     Data _____ / _____ / ______',15,47)
  pdf.setFontSize(10).text(binary ? 'C = certo     E = errado     B = em branco. Passe suas respostas para o portal.' : note ?? 'Preencha um círculo por questão. Depois, passe suas respostas para o simulado no portal.',15,59,{maxWidth:180})
  const rows = Math.ceil(questions.length / 2)
  questions.forEach((question,index) => {
    const x = index < rows ? 15 : 109
    const y = 78 + index % rows * 7.6
    if (index % rows % 2 === 0) pdf.setFillColor('#eff2fb').roundedRect(x,y-5,86,7.5,1,1,'F')
    pdf.setTextColor(ink).setFont('helvetica','bold').setFontSize(10).text(String(question.number ?? index+1).padStart(2,'0'),x+4,y)
    question.options.forEach((_,i)=>{
      const center = x+19+i*14
      pdf.setDrawColor('#5b6887').circle(center,y-1.3,2.8)
      pdf.setFont('helvetica','normal').setFontSize(8).text(binary ? 'CEB'[i] : letters[i],center,y-0.35,{align:'center'})
    })
  })
  pdf.setFontSize(10).setTextColor(ink).text('trilhadaprova.com.br    /    Simulado',15,283)
  return pdf
}

export function makeHistoricalReview(title:string, questions:Question[], answers:Record<string,{result:string}>,
  score:NonNullable<ReturnType<typeof sjpHistoricalResult>>) {
  const pdf = new jsPDF({unit:'mm',format:'a4',compress:true})
  let y = 0
  function header() {
    pdf.setFillColor(ink).rect(0,0,210,33,'F')
    pdf.setTextColor('#ffffff').setFont('helvetica','bold').setFontSize(17).text('Trilha da Prova   /   Correção',15,15)
    pdf.setFont('helvetica','normal').setFontSize(11).text(title,15,25)
    pdf.setTextColor(ink).setFontSize(9).text('São José dos Pinhais   /   Agente Administrativo',15,286)
    pdf.text(String(pdf.getNumberOfPages()),195,286,{align:'right'})
    y = 45
  }
  header()
  pdf.setFontSize(14).setFont('helvetica','bold').text(formatNumber(score.total)+' de 100 pontos',15,y)
  y+=9
  pdf.setFontSize(10).setFont('helvetica','normal')
  for (const section of score.sections) {
    pdf.text(topicLabels[section.subject],15,y)
    pdf.text(section.hits+' de '+section.count,112,y)
    pdf.text(formatNumber(section.points)+' pontos',195,y,{align:'right'})
    y+=6
  }
  pdf.text(score.city ? 'Mínimos de 2017 · 50 pontos, 6 acertos específicos e 14 nas demais disciplinas em conjunto.'
    : 'Mínimo de 2016 · 50 pontos. A nota inclui 1,6 ponto pela questão 15 anulada.',15,y+3)
  y+=16
  for (const q of questions) {
    const lines = wrap(pdf,q.explanation,180,10)
    if (y + lines.length * 5 + 9 > 277) {pdf.addPage();header()}
    const answer = answers[q.id]?.result
    const correct = answer === q.result
    pdf.setFont('helvetica','bold').setFontSize(10).setTextColor(correct ? '#16675e' : '#a33229')
    pdf.text('Questão '+q.number+'    /    '+(correct?'Acerto':'Revisar')+'    /    Marcada '+(answer || '-')+'    /    Gabarito '+q.result,15,y)
    pdf.setTextColor(ink).setFont('helvetica','normal').text(lines,15,y+6,{lineHeightFactor:1.25})
    y+=lines.length*5+12
  }
  return pdf
}

export function makeQuestionPaper(title:string, questions:Question[], sections?:[string,number][], includeKey=true) {
  const pdf = new jsPDF({unit:'mm',format:'a4',compress:true})
  let y = 0
  function heading(label:string) {
    pdf.setFont('helvetica','bold').setFontSize(21).setTextColor(ink).text(label,15,20)
    pdf.setFontSize(11).setFont('helvetica','normal').text(pdfText(title),15,28,{maxWidth:180})
    y=40
  }
  function block(lines:string[],size=11,bold=false) {
    if(y+lines.length*5>282) {pdf.addPage();heading('Continuação')}
    pdf.setTextColor(ink).setFont('helvetica',bold?'bold':'normal').setFontSize(size).text(lines,15,y,{lineHeightFactor:1.25})
    y += lines.length*5+3
  }
  heading(sections ? 'Simulado objetivo' : 'Apostila · Versão prova')
  const codes = questions[0]?.options.includes('Em branco') ? 'CEB' : letters
  block(wrap(pdf,codes==='CEB' ? 'Itens autorais. Certo ou errado. Cada erro desconta um acerto. Em branco vale zero.' : 'Questões autorais. Marque uma alternativa por questão. ' + (includeKey
    ? 'Consulte o gabarito comentado no final.' : 'Registre suas respostas na mesma tentativa do portal. A ordem das alternativas muda a cada tentativa.'),180,11))
  let start = 0
  const labels = new Map(sections?.map(([label,count]) => {
    const entry = [start,label] as const
    start += count
    return entry
  }))
  questions.forEach((question,index) => {
    const prompt=wrap(pdf,`${index+1}. ${question.prompt}`,180,11,true)
    const options=question.options.map((option,i)=>wrap(pdf,`${codes[i]}) ${option}`,174,11))
    const label = labels.get(index)
    if(y+prompt.length*5+3+options.reduce((sum,lines)=>sum+lines.length*5+3,0)+(label?13:0)>282) {pdf.addPage();heading('Versão prova')}
    if (label) block(wrap(pdf,label,180,12,true),12,true)
    block(prompt,11,true)
    options.forEach(lines=>block(lines))
    y+=3
  })
  if (sections) makeAnswerCard(title, questions, undefined, pdf.addPage())
  if (!includeKey) return pdf
  pdf.addPage()
  heading('Gabarito comentado')
  questions.forEach((question,index)=>block(wrap(pdf,`${index+1}. ${codes[question.options.indexOf(question.result)]} · ${question.explanation}`,180,11)))
  return pdf
}
