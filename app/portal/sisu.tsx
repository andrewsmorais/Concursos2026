import { useState } from 'react'
import { sisu2026, sisuAreas, sisuOfficial } from '../../lib/sisu-catalog'
import CatalogCard from './catalog-card'
import catalog from './catalog.module.css'
import styles from './portal.module.css'

const scoreFormat = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const differenceFormat = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: 'exceptZero' })

function CourseCard({ course }: { course: (typeof sisu2026)[number] }) {
  const [value, setValue] = useState('')
  const input = value.trim().replace(',', '.')
  const parsed = /^\d{1,4}(?:\.\d{1,2})?$/.test(input) ? Number(input) : null
  const score = parsed !== null && parsed <= 1000 ? parsed : null
  const difference = score === null ? null : Math.round((score - course.cutoff) * 100) / 100

  return <CatalogCard title={course.title} subtitle={`${course.institution} · ${course.city}`} status="Ampla concorrência · 2026"
    facts={[
      { label: 'Corte de referência', value: scoreFormat.format(course.cutoff) },
      { label: 'Vagas na modalidade', value: course.vacancies },
      { label: 'Sua diferença', value: difference === null ? 'Informe a nota' : differenceFormat.format(difference) },
    ]}>
    <dl className={styles.dates}>
      <div><dt>Campus</dt><dd>{course.campus}</dd></div>
      <div><dt>Grau e turno</dt><dd>Bacharelado · Integral</dd></div>
      <div><dt>Código do curso</dt><dd>{course.code}</dd></div>
      <div><dt>Vagas da ampla concorrência</dt><dd>{course.vacancies} de {course.total} no curso</dd></div>
      <div><dt>Inscrições da edição</dt><dd>19 a 23/01/2026</dd></div>
      <div><dt>Corte da chamada regular</dt><dd>{scoreFormat.format(course.cutoff)}</dd></div>
    </dl>
    {'bonus' in course && <p className={catalog.bonus}>{course.bonus}</p>}

    <label htmlFor={`${course.id}-nota`}>Sua média ponderada para este curso</label>
    <input id={`${course.id}-nota`} inputMode="decimal" placeholder="Ex. 850,50" value={value}
      aria-invalid={Boolean(value.trim()) && score === null}
      aria-describedby={`${course.id}-diferenca`}
      onChange={event => setValue(event.target.value)} />
    <output id={`${course.id}-diferenca`} htmlFor={`${course.id}-nota`} aria-live="polite">
      {difference === null ? (value.trim() ? 'Digite uma nota de 0 a 1.000, com até duas casas decimais.'
        : 'Use a média calculada com os pesos deste curso.') : `${differenceFormat.format(difference)} pontos em relação ao corte de 2026.`}
    </output>
    <p className="study-note">A comparação usa a chamada regular de 2026 como referência histórica.</p>

    <h3>Pesos e notas mínimas</h3>
    <table>
      <thead><tr><th scope="col">Área</th><th scope="col">Peso</th><th scope="col">Mínima</th></tr></thead>
      <tbody>
        {sisuAreas.map((area, index) => <tr key={area}>
          <th scope="row">{area}</th><td>{course.weights[index]}</td><td>{scoreFormat.format(course.minimums[index])}</td>
        </tr>)}
      </tbody>
    </table>
    <div className={styles.links}>
      <a href={course.terms} target="_blank" rel="noreferrer">Termo de adesão</a>
      <a href={course.result} target="_blank" rel="noreferrer">Fonte da nota de corte</a>
      <a href={sisuOfficial} target="_blank" rel="noreferrer">Portal oficial do Sisu</a>
    </div>
  </CatalogCard>
}

export default function Sisu() {
  const [year, setYear] = useState('2026')
  const [query, setQuery] = useState('')
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean)
  const matching = sisu2026.filter(course => terms.every(term =>
    normalize(`${course.title} ${course.institution} ${course.city} ${course.code}`).includes(term)))

  return <>
    <h2 id="study-heading">Cursos pelo Sisu</h2>
    <p>Consulte uma seleção de ofertas oficiais e compare sua média com o corte histórico da mesma modalidade.</p>
    <div className={styles.fields}>
      <div>
        <label htmlFor="sisu-search">Curso, instituição ou cidade</label>
        <input id="sisu-search" type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </div>
      <div>
        <label htmlFor="sisu-year">Ano de ingresso</label>
        <select id="sisu-year" value={year} onChange={event => setYear(event.target.value)}>
          <option>2026</option>
          <option>2027</option>
        </select>
      </div>
    </div>
    {year === '2027' ? <p role="status">O catálogo da Trilha da Prova aguarda as ofertas confirmadas para o Sisu 2027.</p>
      : matching.length > 0 ? <ul className={catalog.cards}>{matching.map(course => <CourseCard key={course.id} course={course} />)}</ul>
      : <p role="status">Nenhuma oferta encontrada. Tente procurar pelo nome do curso ou pela sigla da instituição.</p>}
    <a href={sisuOfficial} target="_blank" rel="noreferrer">Acompanhar no portal oficial do Sisu</a>
  </>
}
