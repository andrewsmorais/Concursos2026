import { Passage } from './annotations'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource-variable/nunito'
import { useState } from 'react'
import { Map, Ruler, Mail, Boxes, History, Quote, Search, FileText } from 'lucide-react'
import { Brain, Lightbulb, Leaf, Sun, Globe, Droplets, Sprout, FlaskConical, Zap, Scale, BookOpen, Users, Clock, Shield, Eye, Landmark, Calculator, Percent, Minus, Plus, Coins, ChartLine, Pencil, MessageCircle, NotebookPen, PenLine, BookText, Star, Target } from 'lucide-react'
import type { Lesson } from '../../lib/visual-lessons'
import styles from './mind-map.module.css'

const colors = ['#414bcf','#31539d','#31539d','#414bcf','#414bcf','#31539d']
const icons = {
  persuadir: [Brain, PenLine, Search, MessageCircle, BookOpen, Eye, Lightbulb],
  mobilidade: [Globe, Map, Search, Coins, Clock, Users, Calculator],
  esporte: [Target, Map, Clock, Brain, Users, Eye, PenLine],
  retrato: [Eye, Users, Sun, Eye, PenLine, Landmark, Lightbulb],
  ingles: [BookText, BookOpen, Target, Clock, Users, Lightbulb, Search],
  espanhol: [MessageCircle, History, Users, Quote, Map, Search, PenLine],
  logica: [Brain, Users, Users, Minus, Plus, Target, Calculator],
  planilhas: [Calculator, Search, Map, Plus, BookOpen, Target, Pencil],
  solucoes: [FlaskConical, Coins, Droplets, Calculator, FlaskConical, Droplets, Percent],
  energia: [Zap, Lightbulb, Clock, Calculator, Zap, Percent, Pencil],
  inferencia: [Search, Pencil, Eye, Users, Lightbulb, Target, MessageCircle],
  estoque: [Boxes, Calculator, Plus, Minus, Boxes, Search, Clock],
  oficio: [Mail, FileText, PenLine, Target, Minus, Users, Eye],
  tese: [PenLine, Search, Target, BookOpen, Quote, Plus, MessageCircle],
  fontes: [History, Users, Clock, Mail, Search, Eye, Pencil],
  escala: [Map, BookOpen, Calculator, Ruler, Search, Map, Globe],
  proporcao: [Calculator, Ruler, Percent, Plus, Minus, Clock, Target],
  fotossintese: [Leaf, Sun, Sprout, Droplets, FlaskConical, Zap, Globe],
  artigo37: [Landmark, BookOpen, Users, Shield, Eye, Clock, Scale],
  porcentagem: [Percent, Calculator, Coins, Plus, Minus, ChartLine, Percent],
  conectivos: [NotebookPen, Pencil, MessageCircle, Clock, BookOpen, PenLine, BookText],
}
// Long statutory names need more than the space between the icon and the leaf labels.
function branchLines(title:string) {
  return title.split(' ').reduce<string[]>((lines,word)=>{
    if (lines.length && lines.at(-1)!.length+word.length<19) lines[lines.length-1]+=' '+word
    else lines.push(word)
    return lines
  },[])
}
const defaultIcons = [BookOpen, Search, PenLine, Landmark, Clock, Lightbulb, Target]

export default function MindMap({ id, lesson, svgRef, initialPart }: {
  initialPart?: string
  id: string; lesson: Lesson; svgRef: React.RefObject<SVGSVGElement | null>
}) {
  const [selected, setSelected] = useState(initialPart && /^p[0-5]$/.test(initialPart) ? Number(initialPart.slice(1)) : 0)
  const [Center, ...pictures] = icons[id as keyof typeof icons] ?? defaultIcons
  const centerLines = lesson.title.split(' ').reduce<string[]>((lines, word) => {
    const last = lines.at(-1)
    if (last && last.length + word.length < 23) lines[lines.length - 1] += ' ' + word
    else lines.push(word)
    return lines
  }, [])
  return <div className={styles.sheet}>
    <header className={styles.mapHeading}>
      <img src="/marca-coruja.svg" alt="" width={36} height={36}/>
      <div><small>Mapa visual</small><strong>{lesson.subject}</strong></div>
    </header>
    <div className={styles.canvas} aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 1080 424" width="100%" xmlns="http://www.w3.org/2000/svg" role="group" aria-label={lesson.title}
        fontFamily="Arial, sans-serif" fill="#101934">
        {lesson.branches.map(([title, words], index) => {
          const Picture = pictures[index]
          const right = index % 2 === 1
          const sign = right ? 1 : -1
          const color = colors[index]
          const y = 67 + Math.floor(index / 2) * 145
          const mid = y === 212
          const x = mid ? 216 : 196
          const delta = 212 - y
          const lines = branchLines(title)
          const position = (value: number) => 540 + sign * value
          return <g key={title} role="button" tabIndex={0} aria-pressed={selected === index}
            aria-label={title + '. ' + words.join(', ')} className={styles.branch}
            onClick={() => setSelected(index)} onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(index) }
            }}>
            <rect x={right ? 665 : 5} y={y - 65} width="410" height="130" rx="20" fill={color} opacity={index === selected ? .08 : 0}/>
            <g transform={'translate(540 ' + y + ') scale(' + sign + ' 1)'} strokeLinecap="round">
              <path d={`M45 ${delta - Math.sign(delta) * 12} C115 ${delta}, 78 6, ${x - 5} 6 S265 6 316 6`} fill="none" stroke={color} strokeWidth="8"/>
              {words.map((word, n) => <path key={word} d={`M316 6 C345 6 326 ${(n - 1) * 39} 355 ${(n - 1) * 39}`} stroke={color} fill="none" strokeWidth="3.8"/>)}
              <circle cx="316" cy="6" r="7.5" fill={color} stroke="#fff" strokeWidth="2"/>
            </g>
            <Picture x={position(142) - 17} y={y - 36} width="34" height="34" fill={color} stroke="#101934" strokeWidth={1.6}/>
            <text x={position(235)} y={y - 7 - (lines.length-1)*14} fontSize={lines.length>1 ? 13 : title.length > 15 ? 14 : 17} fontWeight="bold" textAnchor="middle">
              {lines.map((line,i)=><tspan key={i} x={position(235)} dy={i?14:0}>{line}</tspan>)}
            </text>
            {words.map((word, n) => <text key={word} x={position(364)} y={y + (n-1)*39 + 5}
              textAnchor={right ? 'start' : 'end'} fontWeight="bold" fontSize={word.length > 18 ? 12 : 14}>{word}</text>)}
          </g>
        })}
        <g transform="translate(540 212)" textAnchor="middle" pointerEvents="none">
          <path d="M-96 -18 Q-106 -55 -70 -57 Q-56 -87 -22 -71 Q6 -95 34 -70 Q68 -78 76 -50 Q110 -45 99 -17 Q127 10 96 29 Q103 56 67 57 Q54 84 22 68 Q-6 91 -35 68 Q-74 80 -76 52 Q-110 49 -97 24 Q-123 5 -96 -18Z"
            stroke="#101934" fill="white" strokeWidth="3"/>
          <text y={4 - centerLines.length * 15} fontSize={centerLines.length > 2 ? 14 : 18} fontWeight="900">
            {centerLines.map((line,index) => <tspan key={index} x="0" dy={index === 0 ? 0 : 16}>{line}</tspan>)}
          </text>
          <Center x="-20" y="13" width="40" height="40" fill="#dfe4ff" stroke="#414bcf" strokeWidth={1.6}/>
        </g>
      </svg>
    </div>
    <div className={styles.branchGrid} role="group" aria-label="Ramos do mapa visual">
      <div className={styles.mapCenter}><Center size={29}/><strong>{lesson.title}</strong><small>{lesson.focus}</small></div>
      {lesson.branches.map(([title, words], index) => {
        const Icon = pictures[index]
        return <button type="button" key={title} aria-pressed={selected === index} data-side={index % 2 ? 'right' : 'left'}
          style={{ '--branch-tone': colors[index], '--branch-row': 1 + Math.floor(index / 2) } as React.CSSProperties} onClick={() => setSelected(index)}>
          <strong><span className={styles.branchNumber}>{index + 1}</span>{title}<Icon size={18}/></strong>
          <span className={styles.keywords}>{words.map(word => <span key={word}>{word}</span>)}</span>
        </button>
      })}
    </div>
    <div className={styles.detail} aria-live="polite">
      <strong><Target size={21} /> {lesson.branches[selected][0]}</strong>
      <p><Passage part={'p'+selected} text={lesson.branches[selected][2]}/></p>
    </div>
    <div className={styles.tip}><Star size={21} fill="#ffc727"/> <Passage part="tip" text={lesson.tip}/></div>
  </div>
}
