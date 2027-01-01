'use client'

import { useEffect, useRef, useState } from 'react'
import { EditorContent, useEditor } from '@tiptap/react'
import { Extension } from '@tiptap/core'
import type { Editor } from '@tiptap/core'
import { Plugin } from '@tiptap/pm/state'
import type { Node } from '@tiptap/pm/model'
import StarterKit from '@tiptap/starter-kit'
import { TaskItem, TaskList } from '@tiptap/extension-list'
import { TableKit } from '@tiptap/extension-table'
import Highlight from '@tiptap/extension-highlight'
import {
  Bold, CaseLower, CaseUpper, Check, ChevronDown, CircleCheck, Ellipsis, Eraser, FilePlus2,
  Highlighter, Italic, List, ListOrdered, Printer, Redo2, Rows3,
  Strikethrough, Table2, Trash2, Underline, Undo2, X,
} from 'lucide-react'
import { notebookLimit, notebookPages, notebookText, sheetDocument } from './notebook'
import type { WritingBlock } from './notebook'
import type { EssayPaper } from './essay-paper'
import css from './notebook.module.css'

type Menu = 'format' | 'more' | 'table' | 'blocks'
type EditorProps = {
  blocks: WritingBlock[]
  onChange: (next: WritingBlock[]) => void
  onPrintPage: (page: number) => void
  storageFailed: boolean
  template?: EssayPaper
  blockMenu?: boolean
  editRequest?: number
  readOnly?: boolean
}

const plainText = (doc: Node) => doc.textBetween(0, doc.content.size, '\n\n', '\n')
const dateTime = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

function changeCase(editor: Editor, upper: boolean) {
  const { doc, tr, selection: { from, to } } = editor.state
  doc.nodesBetween(from, to, (node, pos) => {
    if (!node.isText || !node.text) return
    const left = Math.max(pos, from)
    const right = Math.min(pos + node.nodeSize, to)
    const text = node.text.slice(left - pos, right - pos)
    const replacement = upper ? text.toLocaleUpperCase('pt-BR') : text.toLocaleLowerCase('pt-BR')
    if (replacement && replacement !== text) {
      tr.replaceWith(tr.mapping.map(left), tr.mapping.map(right), editor.schema.text(replacement, node.marks))
    }
  })
  editor.view.dispatch(tr)
  editor.commands.focus()
}

function FormatPanel({ editor, close }: { editor: Editor; close: () => void }) {
  const marks = [
    ['Negrito', Bold, 'bold', () => editor.chain().focus().toggleBold().run()],
    ['Itálico', Italic, 'italic', () => editor.chain().focus().toggleItalic().run()],
    ['Sublinhado', Underline, 'underline', () => editor.chain().focus().toggleUnderline().run()],
    ['Tachado', Strikethrough, 'strike', () => editor.chain().focus().toggleStrike().run()],
    ['Marca-texto', Highlighter, 'highlight', () => editor.chain().focus().toggleHighlight().run()],
  ] as const
  const lists = [
    ['Marcadores', List, 'bulletList', () => editor.chain().focus().toggleBulletList().run()],
    ['Numerada', ListOrdered, 'orderedList', () => editor.chain().focus().toggleOrderedList().run()],
    ['Checklist', CircleCheck, 'taskList', () => editor.chain().focus().toggleTaskList().run()],
  ] as const
  return <>
    <div className={css.panelHeader}>Formatar<button type="button" aria-label="Fechar formatação" onClick={close}><X /></button></div>
    <div className={css.headingChoices}>
      {(['Título', 'Cabeçalho', 'Subtítulo', 'Texto'] as const).map((label, i) => {
        const level = (i + 1) as 1 | 2 | 3
        const active = i < 3 ? editor.isActive('heading', { level }) : editor.isActive('paragraph')
        return <button key={label} type="button" aria-pressed={active} onClick={() => {
          if (i === 3) editor.chain().focus().setParagraph().run()
          else editor.chain().focus().setHeading({ level }).run()
          close()
        }}><span>{i < 3 ? `H${level}` : '¶'}</span>{label}{active && <Check />}</button>
      })}
    </div>
    {[marks, lists].map(group => <div className={css.markChoices} key={group[0][0]}>
      {group.map(([label, Icon, name, toggle]) => <button key={label} type="button" title={label} aria-label={label}
        aria-pressed={editor.isActive(name)} onClick={() => { toggle(); close() }}><Icon /></button>)}
    </div>)}
    <div className={css.markChoices}>
      <button type="button" disabled={editor.state.selection.empty} title="Maiúsculas" aria-label="Maiúsculas"
        onClick={() => { changeCase(editor, true); close() }}><CaseUpper /></button>
      <button type="button" disabled={editor.state.selection.empty} title="Minúsculas" aria-label="Minúsculas"
        onClick={() => { changeCase(editor, false); close() }}><CaseLower /></button>
      <button type="button" title="Borracha" aria-label="Borracha" disabled={editor.state.selection.empty}
        onClick={() => { editor.chain().focus().deleteSelection().run(); close() }}><Eraser /></button>
    </div>
    <small>Selecione um trecho para mudar a caixa ou apagar.</small>
  </>
}

export default function NotebookEditor({ blocks, onChange, onPrintPage, storageFailed, template, blockMenu, editRequest, readOnly }: EditorProps) {
  const [pageId, setPageId] = useState(blocks[0].id)
  const [menu, setMenu] = useState<Menu>()
  const [ruled, setRuled] = useState(true)
  const [limitReached, setLimitReached] = useState(false)
  const bar = useRef<HTMLDivElement>(null)
  const container = useRef<HTMLDivElement>(null)
  const pages = notebookPages(blocks)
  const index = Math.max(0, pages.findIndex(page => page[0].id === pageId))
  const sheet = pages[index]
  const fullText = notebookText(blocks)
  const words = fullText.match(/\S+/g)?.length ?? 0
  const otherLength = fullText.length - notebookText(sheet).length
  const sheetId = sheet[0].id
  const limit = blockMenu ? 32_000 : notebookLimit
  const editor = useEditor({
    immediatelyRender: false,
    editable: !readOnly,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] }, link: false, horizontalRule: false,
        codeBlock: false, code: false, blockquote: false, trailingNode: false,
      }),
      TaskList, TaskItem, Highlight, TableKit,
      Extension.create({
        name: 'notebookLimit',
        addProseMirrorPlugins: () => [new Plugin({
          filterTransaction(tr) {
            if (!tr.docChanged) return true
            const length = plainText(tr.doc).length
            const allowed = length + otherLength <= limit || length < plainText(tr.before).length
            setLimitReached(!allowed)
            return allowed
          },
        })],
      }),
    ],
    editorProps: {
      attributes: {
        class: css.content, role: 'textbox', 'aria-label': index === 0 ? 'Seu rascunho' : `Folha ${index + 1}`,
        'aria-multiline': 'true', lang: 'pt-BR', spellcheck: 'true', autocapitalize: 'sentences',
      },
      handleKeyDown(view, event) {
        if (!blockMenu || readOnly || event.key !== '/' || event.isComposing ||
          !view.state.selection.empty || view.state.selection.$from.parentOffset !== 0) return false
        event.preventDefault()
        setMenu('blocks')
        return true
      },
    },
    content: sheetDocument(sheet),
    onUpdate: ({ editor: current }) => {
      const next = [...pages]
      next[index] = [{
        id: sheetId, kind: 'p', pageBefore: index ? true : undefined,
        text: plainText(current.state.doc), doc: current.getJSON(), modified: Date.now(),
      }]
      onChange(next.flat())
    },
  }, [sheetId])

  useEffect(() => { editor?.setEditable(!readOnly, false) }, [editor, readOnly])
  const lastEdit = useRef(0)
  useEffect(() => {
    if (!editRequest) { lastEdit.current = 0; return }
    if (!editor || readOnly || lastEdit.current === editRequest) return
    lastEdit.current = editRequest
    editor.commands.focus('end')
  }, [editor, editRequest, readOnly])
  useEffect(() => {
    if (menu === 'blocks') bar.current?.querySelector<HTMLElement>('[data-menu="blocks"] button')?.focus()
  }, [menu])

  function open(next: Menu) { setMenu(menu === next ? undefined : next) }
  function close() { setMenu(undefined) }
  useEffect(() => {
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as HTMLElement)) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (menu) { close(); editor?.commands.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu, editor])


  function switchSheet(id: string) {
    close()
    setLimitReached(false)
    setPageId(id)
    container.current?.scrollIntoView({ block: 'start' })
  }
  function addSheet() {
    const id = crypto.randomUUID()
    const next = [...pages]
    next.splice(index + 1, 0, [{ id, kind: 'p', text: '', pageBefore: true }])
    onChange(next.flat())
    switchSheet(id)
  }
  function removeBlank() {
    if (pages.length < 2 || !editor?.isEmpty) return
    const next = pages.filter((_, i) => i !== index).flat()
    next[0] = { ...next[0], pageBefore: undefined }
    onChange(next)
    switchSheet(pages[index ? index - 1 : 1][0].id)
  }

  if (!editor) return <p role="status">Abrindo caderno…</p>
  const modified = sheet[0].modified
  return <div className={css.notebook} ref={container}>
    {!readOnly && <div className={css.toolbar} ref={bar} role="group" aria-label="Formatação do caderno"
      onMouseDown={event => { if ((event.target as HTMLElement).closest('button')) event.preventDefault() }}>
      <button type="button" className={css.format} aria-label="Título e formatação" aria-expanded={menu === 'format'}
        title="Título e formatação" onClick={() => open('format')}><b>Aa</b><span>Título</span><ChevronDown /></button>
      {blockMenu && <button type="button" className={css.addBlock} title="Adicionar bloco" aria-label="Adicionar bloco"
        aria-expanded={menu === 'blocks'} onClick={() => open('blocks')}>
        <FilePlus2 /><span>Adicionar bloco</span>
      </button>}
      <button type="button" aria-label="Lista de verificação" title="Lista de verificação" aria-pressed={editor.isActive('taskList')}
        onClick={() => { close(); editor.chain().focus().toggleTaskList().run() }}><CircleCheck /></button>
      <button type="button" aria-label="Tabela" aria-expanded={menu === 'table'} title="Tabela"
        onClick={() => open('table')}><Table2 /></button>
      <span className={css.space} />
      <button type="button" aria-label="Desfazer" title="Desfazer" disabled={!editor.can().undo()}
        onClick={() => { close(); editor.chain().focus().undo().run() }}><Undo2 /></button>
      <button type="button" aria-label="Refazer" title="Refazer" disabled={!editor.can().redo()}
        onClick={() => { close(); editor.chain().focus().redo().run() }}><Redo2 /></button>
      {template && <button type="button" aria-label="Grifar seleção" title="Grifar seleção" aria-pressed={editor.isActive('highlight')}
        onMouseDown={event => event.preventDefault()} onClick={() => editor.chain().focus().toggleHighlight().run()}><Highlighter /></button>}
      <button type="button" aria-label="Mais opções" aria-expanded={menu === 'more'} title="Mais opções"
        onClick={() => open('more')}><Ellipsis /></button>
      {menu && <div className={css.panel} data-menu={menu}>
        {menu === 'blocks' && [
          ['Parágrafo', () => editor.chain().focus().setParagraph().run()],
          ['Título', () => editor.chain().focus().setHeading({ level: 1 }).run()],
          ['Subtítulo', () => editor.chain().focus().setHeading({ level: 2 }).run()],
          ['Cabeçalho menor', () => editor.chain().focus().setHeading({ level: 3 }).run()],
          ['Lista com marcadores', () => editor.chain().focus().toggleBulletList().run()],
          ['Lista numerada', () => editor.chain().focus().toggleOrderedList().run()],
          ['Lista de tarefas', () => editor.chain().focus().toggleTaskList().run()],
          ['Tabela', () => editor.chain().focus().insertTable({ rows: 2, cols: 2, withHeaderRow: true }).run()],
        ].map(([label, run]) => <button type="button" key={label as string} onClick={() => {
          (run as () => boolean)(); close()
        }}>{label as string}</button>)}
        {menu === 'format' && <FormatPanel editor={editor} close={close} />}
        {menu === 'more' && <>
          <button type="button" onClick={addSheet} disabled={fullText.length + 2 > limit}><FilePlus2 />Nova folha</button>
          <button type="button" onClick={() => { close(); onPrintPage(index) }}><Printer />Imprimir esta folha</button>
          {!template && <button type="button" onClick={() => { close(); setRuled(!ruled) }}><Rows3 />{ruled ? 'Ocultar linhas' : 'Mostrar linhas'}</button>}
          {pages.length > 1 && editor.isEmpty && <button type="button" onClick={removeBlank}><Trash2 />Remover folha vazia</button>}
        </>}
        {menu === 'table' && (editor.isActive('table') ? <>
          <button type="button" onClick={() => { editor.chain().focus().addRowAfter().run(); close() }}>Adicionar linha</button>
          <button type="button" onClick={() => { editor.chain().focus().addColumnAfter().run(); close() }}>Adicionar coluna</button>
          <button type="button" onClick={() => { editor.chain().focus().deleteRow().run(); close() }}>Remover linha</button>
          <button type="button" onClick={() => { editor.chain().focus().deleteColumn().run(); close() }}>Remover coluna</button>
          <button type="button" onClick={() => { editor.chain().focus().deleteTable().run(); close() }}>Remover tabela</button>
        </> : <button type="button" onClick={() => { editor.chain().focus().insertTable({ rows: 2, cols: 2, withHeaderRow: false }).run(); close() }}>Inserir tabela 2 × 2</button>)}
      </div>}
    </div>}
    <div className={css.meta}>
      <div role="group" aria-label="Folhas do caderno" className={css.sheets}>
        {pages.map(([page], i) => <button type="button" key={page.id} aria-current={index === i ? 'page' : undefined}
          onClick={() => switchSheet(page.id)}>Folha {i + 1}</button>)}
      </div>
      <span>{words} {words === 1 ? 'palavra' : 'palavras'}</span>
      {modified && <time dateTime={new Date(modified).toISOString()}>{dateTime.format(modified)}</time>}
    </div>
    {limitReached && <p role="alert">O limite é de {limit.toLocaleString('pt-BR')} caracteres. Reduza o trecho antes de inserir.</p>}
    <div className={css.sheet} data-ruled={template ? ['lined', 'exam', 'margin'].includes(template) : ruled} data-template={template} data-empty={editor.isEmpty}>
      {template === 'exam' && <div className={css.numbers} aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => <span key={i}>{i + 1}</span>)}
      </div>}
      <EditorContent editor={editor} className={css.rich} />
    </div>
    <div className={css.status}>
      <span>{storageFailed ? 'Não foi possível salvar' : fullText.trim() ? 'Rascunho salvo neste navegador' : 'Salvamento automático neste navegador'}</span>
      <span>{fullText.length.toLocaleString('pt-BR')} / {limit.toLocaleString('pt-BR')}</span>
    </div>
  </div>
}
