import { useState } from 'react'
import { essayGuide, inepArchive } from '../../lib/exam-catalog'
import type { Contest } from '../../lib/exam-catalog'
import type { Syllabus } from '../../lib/study-plan'
import styles from './portal.module.css'

const constitution = 'https://www4.planalto.gov.br/legislacao/portal-legis/legislacao-1/constituicao'
const procuradorExample = 'https://www2.alerj.rj.gov.br/biblioteca/assets/documentos/pdf/concursos/alerj/procurador_2025.pdf#page=28'

export default function StudyMaterials({ isContestTrack, contest, syllabus, onSave, onAgenda }: {
  isContestTrack: boolean
  contest?: Contest
  syllabus?: Syllabus
  onSave: (syllabus: Syllabus) => void
  onAgenda: () => void
}) {
  const [role, setRole] = useState(syllabus?.role ?? '')
  const [topics, setTopics] = useState(syllabus?.topics ?? '')
  const [saved, setSaved] = useState(false)

  return <>
    <h2 id="study-heading">Materiais de estudo</h2>
    {!isContestTrack && <>
      <p><a href={inepArchive}>Provas e gabaritos do Enem no Inep</a></p>
      <p><a href={essayGuide}>Cartilha de redação do Inep</a></p>
    </>}
    {isContestTrack && <>
      <h3>Conteúdo programático</h3>
      {contest ? <>
        <p>Abra o <a href={contest.official}>edital de {contest.organization}</a>, confira as retificações e registre os assuntos do cargo que você quer disputar.</p>
        <form className={styles.plannerForm} onSubmit={event => {
          event.preventDefault()
          onSave({ role: role.trim(), topics: topics.trim() })
          setSaved(true)
        }}>
          <label htmlFor="syllabus-role">Cargo escolhido</label>
          <input id="syllabus-role" value={role} maxLength={100} placeholder="Ex.: Analista administrativo"
            onChange={event => { setRole(event.target.value); setSaved(false) }} />
          <label htmlFor="syllabus-topics">Assuntos do edital, um por linha</label>
          <textarea id="syllabus-topics" rows={5} value={topics} maxLength={4000}
            onChange={event => { setTopics(event.target.value); setSaved(false) }} />
          <button type="submit">Salvar conteúdo no plano</button>
          {saved && <p role="status">Conteúdo guardado para este concurso.</p>}
        </form>
      </> : <>
        <p>Escolha um concurso na agenda para registrar o conteúdo programático do seu cargo e incluí-lo na rotina.</p>
        <button type="button" className="study-secondary" onClick={onAgenda}>Escolher concurso</button>
      </>}
      <h3>Carreiras jurídicas</h3>
      <details className={styles.exitNotice}>
        <summary>Direito Administrativo · Princípios da administração pública</summary>
        <p>O art. 37, caput, da Constituição submete a administração pública aos princípios da legalidade, impessoalidade, moralidade, publicidade e eficiência. Use essas cinco lentes para analisar um ato administrativo.</p>
        <ul>
          <li><strong>Legalidade.</strong> Identifique a norma que fundamenta a atuação do órgão.</li>
          <li><strong>Impessoalidade.</strong> Verifique se o ato atende a uma finalidade pública, sem favorecimento ou promoção pessoal.</li>
          <li><strong>Moralidade.</strong> Examine se a conduta observou deveres como honestidade e boa-fé.</li>
          <li><strong>Publicidade.</strong> Considere como os atos devem ser divulgados e quais hipóteses legais justificam sigilo.</li>
          <li><strong>Eficiência.</strong> Avalie como os recursos são usados e o resultado que o serviço entrega à população.</li>
        </ul>
        <p><strong>Exercício discursivo.</strong> Uma campanha institucional de vacinação destaca a imagem e o nome do prefeito em caráter pessoal. Qual princípio está diretamente em jogo? Justifique com base no art. 37.</p>
        <details>
          <summary>Ver resposta comentada</summary>
          <p>O princípio mais diretamente ligado ao caso é a impessoalidade. A divulgação pode informar a população sobre a vacinação, mas o art. 37, § 1º, veda a promoção pessoal de autoridades ou servidores por meio da publicidade institucional.</p>
        </details>
        <p><a href={constitution}>Ler o art. 37 no texto atualizado da Constituição</a></p>
        <p><a href={procuradorExample}>Consultar o conteúdo programático do concurso de Procurador da ALERJ de 2025</a></p>
      </details>
    </>}
  </>
}
