import type { ExamSubject } from '../exam-history'
import type { Question } from '../study'
import type { Lesson } from '../visual-lessons'

export type Unit = {
  subject: ExamSubject
  discipline: string
  title: string
  intro: string
  // In C/E, the two applications are respectively valid and invalid.
  // In multiple choice, both ask for the same term in different situations.
  items: [term:string, first:string, second:string, explanation:string, keywords:[string,string]][]
}

type Block = [label:string, chapters:Record<string, [unit:Unit, page:number, sample?:number]>]
export function course(id:string, title:string, file:string, blocks:Block[], minimum:number, cutoffs?:number[]) {
  const binary = !!cutoffs
  const sections: [string,number][] = []
  const rows: [string,string,string[]][] = []
  const lessons: Record<string,Lesson> = {}
  const quizzes: Question[] = []
  const versions: [Question[],Question[]] = [[],[]]
  let offset = 0
  for (const [label, entries] of blocks) {
    const start = offset
    for (const [name,[unit,page,sample=unit.items.length]] of Object.entries(entries)) {
      const chapter = id + '-' + name
      const {subject,discipline,items} = unit
      const terms = items.map(row=>row[0])
      const tip = 'Revise “'+unit.title+'” e explique a regra com outro exemplo.'
      rows.push([discipline,unit.title+' · '+title,[chapter]])
      const [term, first,, explanation] = items[0]
      const prompt = binary ? 'Qual é o conceito em foco nesta afirmação? '+first : first
      const solution = term+' — '+explanation
      const quizOptions = terms.slice(0,4)
      quizOptions.splice((rows.length+Math.floor(rows.length/4))%4,0,...quizOptions.splice(0,1))
      quizzes.push({chapter,subject,prompt,tip,explanation:solution,result:term,options:quizOptions,id:'book-v1-'+chapter})
      lessons[chapter] = {
        subject:discipline,title:unit.title,focus:label,intro:unit.intro,tip,
        source:[title+' · Programa, pág. '+page,file+'#page='+page],
        exercise:[prompt,solution],
        branches:[
          ...items.map(([key,example,,why,keywords]):Lesson['branches'][number]=>[key,keywords,binary ? example+' '+why : example+' '+key+'. '+why]),
          ['Aplicação',[...items[3][4],binary?'Julgue a frase':'Resolva o caso'], binary
            ? 'A afirmação “'+items[3][2]+'” está errada. '+items[3][3]
            : items[3][2]+' A resposta é '+items[3][0]+'. '+items[3][3]],
        ],
      }
      items.forEach(([key,a,b,why],i)=>{
        // Alternate the concepts sampled in each FCC booklet without changing block sizes.
        // Stable identifiers are tied to the underlying item, independent of the order of the test.
        const firstTrue = ((offset + i) * 37 + offset * 11 + i*i) % 13 < 7
        versions.forEach((version,form)=>{
          if (form === 0 ? i>=sample : i<items.length-sample) return
          const useFirst = firstTrue === (form===0)
          const result = binary ? (useFirst ? 'Certo' : 'Errado') : key
          version.push({
            chapter,subject,id:id+'-'+(form?'b':'a')+'-'+name+'-'+i,
            prompt:binary ? (useFirst?a:b) : (form?b:a),
            options:binary ? ['Certo','Errado','Em branco'] : [...terms.slice((i*3+Math.floor(offset/5)+form)%5), ...terms.slice(0,(i*3+Math.floor(offset/5)+form)%5)],
            result,explanation:binary ? (useFirst ? why : a+' '+why) : key+' — '+why, tip,
          })
        })
      })
      offset+=sample
    }
    sections.push([label,offset-start])
    // Interleave the subjects within each official block in the second paper.
    const second=versions[1].splice(start)
    for(let i=4;i>=0;i--) for(let j=i;j<second.length;j+=5) versions[1].push(second[j])
  }
  function paper(form:0|1) {
    return {title,prefix:id+(form?'-b-':'-a-'),sections,minimum,noZero:false,cutoffs,
      weighted:!binary,points:binary ? 1 : 10/offset,questions:versions[form].map((q,i)=>({...q,number:i+1}))}
  }
  return {lessons,rows,quizzes,exams:[paper(0),paper(1)] as [ReturnType<typeof paper>,ReturnType<typeof paper>]}
}
