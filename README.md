# Trilha da Prova • prévia local
Instale Node.js 24 LTS. Extraia o ZIP e abra a pasta trilhadaprova no VS Code.
No terminal dessa pasta, execute npm ci e depois npm run dev.
Abra http://localhost:3000. Encerre com Ctrl+C.

O portal em `/portal` funciona sem chaves. As tentativas e os rascunhos ficam no armazenamento deste navegador. O portal ainda não usa conta de aluno nem realiza cobranças.
O arquivo .env.local vem com campos vazios. Se necessário, copie .env.example para .env.local.
Somente NEXT_PUBLIC_ pode ficar exposto ao navegador. Não adicione esse prefixo a segredos.
Ao inserir chaves do Asaas, escape cada dólar com uma barra invertida (\$) no .env.local.
Use somente o Sandbox para desenvolvimento. Reinicie o servidor após editar variáveis.
Não envie .env.local, a pasta preenchida ou capturas das chaves ao GitHub ou ao chat.
Para implantação, configure as variáveis separadamente na Vercel.

## Treino e revisão

No portal, escolha Enem ou Concursos e abra o Simulado. Cada tema de matemática oferece 10, 20 ou 30 exercícios. No modo dissertativo, o código confere o resultado numérico e mostra a resolução junto da justificativa. Em Redação, selecione o tema e siga o roteiro da trilha.

Para testar feedback com IA, defina `STUDY_AI_LOCAL=true` no `.env.local` e execute `npm run dev -- --hostname 127.0.0.1`. A NVIDIA usa o `NVIDIA_MODEL` já configurado para a revisão de uma justificativa por vez. A OpenAI usa `OPENAI_STUDY_MODEL` (padrão `gpt-6.1-terra`) para a redação. Os provedores são chamados somente quando você solicita feedback. Use textos fictícios sem dados pessoais. A rota de IA fica desativada fora do modo de desenvolvimento. Para disponibilizá-la a alunos, implemente autenticação e cotas por conta.

## Agenda e fontes

A agenda mostra uma seleção de editais oficiais por ano de prova, com busca textual e filtro por UF. Os detalhes remetem ao órgão ou à banca e o aviso de saída identifica quem recebe a inscrição. O acervo do Enem reúne links do Inep para provas, gabaritos, temas e redações comentadas. Os PDFs ficam na fonte.

- PCI Concursos. Solicite autorização escrita para a integração comercial antes de efetuar consultas pelo SaaS. Consulte os [termos de uso](https://www.pciconcursos.com.br/termos-de-uso).
- Editais do Brasil. Avalie o [canal de parcerias](https://editaisdobrasil.com/parceiros) para acesso comercial e confirme o que pode ser armazenado e exibido.

Com o acesso comercial confirmado, conecte o endpoint MCP autorizado no servidor Next.js com o cliente MCP oficial e o transporte fornecido pelo parceiro. Liste as ferramentas disponíveis e permita apenas as consultas de concursos necessárias ao portal. Normalize os resultados com órgão, prazo, URL do edital e data da conferência. Confira datas e alterações no edital e nas retificações antes de exibi-las como confirmadas. Nenhuma consulta precisa passar pela IA para alimentar a agenda.

## Evolução do portal

1. **Catálogo e provas.** Ampliar a cobertura com diários, órgãos e bancas, por esfera e UF. Publicar o alcance da busca. Guardar o edital, retificações, data da conferência e prazos por cargo. Manter estágios distintos para autorizado, edital publicado, inscrição aberta, suspenso e encerrado. Confirmar com a PCI por escrito as permissões de consulta comercial, exibição de campos, links, retenção, frequência e acesso a provas. O MCP público filtra os concursos por inscrições abertas e a busca de provas devolve links do acervo. A agenda futura e o histórico precisam de fontes próprias.
2. **Conta do aluno.** Levar tentativas, versões de redação e preferências para o Supabase com autenticação e políticas de acesso por aluno. Preservar os rascunhos locais via importação explícita. Adicionar backup, exportação e exclusão pelo titular.
3. **Aprendizagem.** Ampliar o banco próprio ou autorizado por disciplina e dificuldade. Priorizar revisão dos erros e repetir a habilidade com enunciados novos. Guardar feedback de redação junto da versão corrigida e acompanhar evolução por critério. Revalidar a OpenAI com saldo de API e testar a qualidade em amostras.
4. **Acompanhamento.** Adicionar concursos salvos e alertas de inscrição, retificação e prova, com preferência do aluno. Solicitar dados de inscrição somente no site oficial do órgão ou da banca.

Nesta versão, tentativas concluídas e versões guardadas da redação ficam neste navegador. O progresso compara simulados de mesmo tema, tamanho e modalidade. A checagem de português usa regras locais para casos comuns.

No menu do portal, as buscas de concursos, cidade e provas usam o catálogo local. A busca geral também encontra os cargos cadastrados. O caderno permite alternar o bloco entre texto, H1, H2 e H3 e imprime a versão formatada. O simulado libera a correção das novas tentativas depois que todas as respostas forem preenchidas.

No caderno, selecione um trecho para aplicar negrito, mudar a caixa das letras ou apagar. Use **Nova folha** e **Imprimir esta folha** para imprimir uma folha A4 pautada. **Checar português** consulta o dicionário brasileiro VERO no servidor, sem chamada de IA. **Terminei** guarda a versão e libera o botão de correção pela OpenAI quando configurada. O dicionário está disponível sob [LGPL 3.0 ou MPL 2.0](https://github.com/wooorm/dictionaries/blob/main/dictionaries/pt/license).

## Preparação por concurso

Em **Meu perfil**, escolha Enem ou um concurso do catálogo, indique o que quer melhorar e o que já domina, e marque os dias e o tempo disponível. O portal salva o perfil neste navegador e monta a primeira rotina sem chamar um provedor de IA. A rotina preserva as sessões já registradas quando o perfil é atualizado.

Em **Meu progresso**, o gráfico circular mostra a proporção de sessões concluídas na semana. As barras mostram o aproveitamento das últimas tentativas, com acesso à correção. A variação compara tentativas do mesmo tema, modalidade e quantidade de questões. A contagem até a prova usa a data do concurso selecionado no catálogo.

Abra um edital na agenda e selecione **Focar neste concurso**. A preparação guarda o simulado atual, tentativas concluídas, redações, rotina e assuntos do edital pelo identificador do concurso. Em **Plano de estudo**, escolha os dias da semana e a duração por dia. Registre sessões concluídas para acompanhar o progresso. Os avisos ficam dentro do portal. A seleção de um concurso que envolva uma prova dentro dos próximos 30 dias pede confirmação, preservando o histórico dos concursos.

Em **Materiais de estudo**, registre o cargo e os assuntos consultados no edital e nas suas retificações. O plano percorre esses assuntos nas sessões semanais. O portal oferece um primeiro texto de Direito Administrativo com exercício e links para fontes oficiais. O diagnóstico local prioriza os temas com menor aproveitamento entre as últimas tentativas. Quando a NVIDIA está habilitada para teste local, a análise opcional usa o resumo numérico e a disponibilidade, sem enviar o texto do edital ou das redações.

## Página pública

O catálogo em `/` leva aos guias `/trilhas/enem` e `/trilhas/concursos`. Essas páginas são geradas como HTML e constam em `/sitemap.xml`. O `/robots.txt` permite o Google e o OAI-SearchBot. Após publicar no domínio oficial, envie o sitemap pelo Google Search Console e confira o rastreamento. O fluxo `/assinar` mostra o plano e o estado atual do checkout.
