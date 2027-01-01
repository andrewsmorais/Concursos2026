# Trilha da Prova • prévia local
Instale Node.js 24 LTS. Extraia o ZIP e abra a pasta trilhadaprova no VS Code.
No terminal dessa pasta, execute npm ci e depois npm run dev.
Abra http://localhost:3000. Encerre com Ctrl+C.

O portal em `/portal` funciona como prévia sem conta. Em `/entrar`, o Supabase Auth permite cadastro e acesso por e-mail e senha, recuperação de senha e login via Google quando habilitado no projeto. A prévia usa armazenamento local. A conta sincroniza estudos com o Supabase e inicia sete dias gratuitos. O pagamento é simulado no Asaas Sandbox.
O arquivo .env.local vem com campos vazios. Se necessário, copie .env.example para .env.local.
Somente NEXT_PUBLIC_ pode ficar exposto ao navegador. Não adicione esse prefixo a segredos.
Ao inserir chaves do Asaas, escape cada dólar com uma barra invertida (\$) no .env.local.
Use somente o Sandbox para desenvolvimento. Reinicie o servidor após editar variáveis.
Não envie .env.local, a pasta preenchida ou capturas das chaves ao GitHub ou ao chat.
Para implantação, configure as variáveis separadamente na Vercel.

Para autenticar, use `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Em Authentication → URL Configuration no Supabase, informe `https://www.trilhadaprova.com.br` como Site URL e autorize `/auth/callback` no domínio de produção e nos endereços de desenvolvimento usados. Para recuperação, autorize também a variante `/auth/callback?mode=recovery` em cada ambiente. No Google Cloud, o redirecionamento OAuth permitido é o endereço `/auth/v1/callback` exibido no provedor Google do Supabase. Cadastre as credenciais do Google no painel do Supabase.

Para reproduzir a prévia da porta 3217, execute `npm run dev -- --hostname 127.0.0.1 --port 3217 --webpack`. Os retornos dessa sessão são `http://127.0.0.1:3217/auth/callback` e `http://127.0.0.1:3217/auth/callback?mode=recovery`. Abra o link do e-mail no mesmo navegador e perfil em que iniciou o fluxo. O botão do Google fica indisponível enquanto o provedor estiver desativado ou se o servidor não conseguir confirmar sua disponibilidade.

## Treino e revisão

No portal, escolha Enem ou Concursos e abra o Simulado. Selecione Português, História, Geografia, Matemática ou uma combinação das quatro, com 10, 15, 20 ou 30 exercícios. Depois de terminar, consulte as resoluções e filtre as questões que você errou. O cronômetro pode ser iniciado e pausado durante o treino. Em Matemática, Porcentagem e Razão e proporção, o modo dissertativo confere o resultado numérico e mostra a resolução junto da justificativa. Em Redação, escolha um tema de edição do Enem, um tema do acervo de concursos ou informe o seu.

Para testar feedback com IA, defina `STUDY_AI_LOCAL=true` no `.env.local` e execute `npm run dev -- --hostname 127.0.0.1`. A NVIDIA usa o `NVIDIA_MODEL` para justificativas e explicações. A revisão adicional pela OpenAI usa `OPENAI_STUDY_MODEL` (padrão `gpt-6.1-terra`). Os provedores são chamados quando você solicita feedback.

A Corujinha usa Claude Haiku 5.5 para transcrever manuscritos e revisar redações. Salve `ANTHROPIC_API_KEY` como segredo no servidor. Em desenvolvimento, use `STUDY_AI_LOCAL=true` somente em localhost. Na Vercel use o ambiente Production. Com a chave, o padrão `STUDY_AI_CLAUDE_PRODUCTION=owner` restringe o teste à conta confirmada indicada por `SUPER_ADMIN_USER_ID`. Use `false` para desligar. A autenticação, a chave privada do Supabase e a migração study_essay_quota devem estar configuradas. Teste uma redação fictícia e verifique o histórico de consumo. Antes de liberar a alunos, confira as [orientações para menores da Anthropic](https://support.claude.com/en/articles/9307344-responsible-use-of-anthropic-s-models-guidelines-for-organizations-serving-minors). Com `STUDY_AI_CLAUDE_PRODUCTION=true` têm acesso também os usuários com teste ou assinatura ativa. Faça novo deploy após mudar as variáveis.

O limite diário é de três solicitações por conta e 100 para todo o portal, no horário de Brasília. O painel estima custos pela variável `ANTHROPIC_BRL_PER_MILLION` com dois números separados por vírgula. O padrão 0.55,2.75 usa um câmbio de referência de R$ 5,50 por dólar. Ajuste conforme a [tarifa do Claude](https://platform.claude.com/docs/en/about-claude/pricing). O provedor recebe apenas a solicitação escolhida. Não há nova cobrança automática por tentativa ou troca silenciosa de provedor.

### Redação manuscrita

Em Redação → Escrever à mão, use a caneta ou o mouse. A escrita com o dedo é opcional. Selecione a mão para rolar e use o zoom do caderno para ampliar a folha. Os traços e a transcrição provisória ficam no IndexedDB do navegador por conta e tema. Procure o rascunho em Meus textos. A agenda e o histórico recebem a versão em texto após o registro ou a correção. Baixe o PDF A4 para conservar os traços antes de limpar o navegador ou trocar de aparelho.

Cada leitura e cada correção consomem uma solicitação, inclusive em caso de falha do provedor. Para testar, peça a leitura de uma folha fictícia, revise as palavras em dúvida e confirme a correção. Só o comando de leitura envia a imagem dos traços. A correção envia o texto conferido. Sem o serviço, é possível transcrever manualmente, checar o português e registrar a versão.

## Agenda e fontes

A agenda mostra uma seleção de editais oficiais por ano de prova, com busca textual e filtro por UF. O portal abre as cópias disponíveis de editais, cadernos e gabaritos no leitor de PDF. Consulte o ano, a banca e o cargo ao usar provas anteriores.

Nos cadernos pessoais de TRT-23 (2022) e São José dos Pinhais (2017), o PDF permanece na aba. Para reabrir o arquivo em outro treino no mesmo navegador, marque a opção de guardar. Use Remover PDF para excluir a cópia local. Em aparelhos compartilhados, evite guardar documentos no perfil de prévia.

Os oito concursos publicados têm dois simulados autorais cada. No menu Simulado, escolha o concurso e abra Prova completa para selecionar o caderno. Cada prova mantém a ordem das questões e a pontuação prevista no portal. A correção objetiva é feita por gabarito local.

| Trilha | Questões por caderno | Questões extras no treino por disciplina |
| --- | --- | --- |
| PM-SP | 60 | 5 de Informática |
| TJSP | 70 | 5 de Matemática |
| SEAP-PE | 60 | 5 de Português |
| São José dos Pinhais | 50 | 3 de Matemática e 2 de Informática |
| Seduc-SP | 30 | O segundo caderno acrescenta 10 de Gestão de Sala de Aula e 20 de Língua Portuguesa |
| TRT-23 | 60 | 5 de Gestão de pessoas |
| SES-DF | 120 | 5 de Materiais e patrimônio |
| SEEDF | 120 | 5 de Informática |

O treino por disciplina prioriza questões sem resposta no histórico daquela preparação. Se o aluno pedir mais questões do que restam, o sorteio completa a quantidade com questões de revisão, sem repetir uma questão no mesmo treino. A contagem por concurso inclui assuntos comuns a mais de um edital.

Em Notas, escolha Modelos de notas para criar uma página estruturada ou Nova página para começar do zero. Modelos de folha muda o papel sem substituir o texto, os grifos e os desenhos. Ações da página permite renomear ou enviar a página à lixeira. Restaurar recupera também as subpáginas excluídas com ela.

- PCI Concursos. Solicite autorização escrita para a integração comercial antes de efetuar consultas pelo SaaS. Consulte os [termos de uso](https://www.pciconcursos.com.br/termos-de-uso).
- Editais do Brasil. Avalie o [canal de parcerias](https://editaisdobrasil.com/parceiros) para acesso comercial e confirme o que pode ser armazenado e exibido.

Com o acesso comercial confirmado, conecte o endpoint MCP autorizado no servidor Next.js com o cliente MCP oficial e o transporte fornecido pelo parceiro. Liste as ferramentas disponíveis e permita apenas as consultas de concursos necessárias ao portal. Normalize os resultados com órgão, prazo, URL do edital e data da conferência. Confira datas e alterações no edital e nas retificações antes de exibi-las como confirmadas. Nenhuma consulta precisa passar pela IA para alimentar a agenda.

## Evolução do portal

1. **Catálogo e provas.** Ampliar a cobertura com diários, órgãos e bancas, por esfera e UF. Publicar o alcance da busca. Guardar o edital, retificações, data da conferência e prazos por cargo. Manter estágios distintos para autorizado, edital publicado, inscrição aberta, suspenso e encerrado. Confirmar com a PCI por escrito as permissões de consulta comercial, exibição de campos, links, retenção, frequência e acesso a provas. O MCP público filtra os concursos por inscrições abertas e a busca de provas devolve links do acervo. A agenda futura e o histórico precisam de fontes próprias.
2. **Conta do aluno.** Levar tentativas, versões de redação e preferências para o Supabase com autenticação e políticas de acesso por aluno. Preservar os rascunhos locais via importação explícita. Adicionar backup, exportação e exclusão pelo titular.
3. **Aprendizagem.** Ampliar o banco próprio ou autorizado por disciplina e dificuldade. Priorizar revisão dos erros e repetir a habilidade com enunciados novos. Acompanhar a evolução da redação por critério. Revalidar a OpenAI com saldo de API e testar a qualidade em amostras.
4. **Acompanhamento.** Adicionar concursos salvos e alertas de inscrição, retificação e prova, com preferência do aluno. Solicitar dados de inscrição somente no site oficial do órgão ou da banca.

O progresso compara simulados de mesmo tema, tamanho e modalidade. A checagem de português usa regras locais para casos comuns.

Em **Pesquisar concursos**, a lista pode ser filtrada por nome, órgão, cargo, banca, cidade, UF, ano da prova e situação no cronograma. **Pesquisar provas** abre o acervo de provas e gabaritos. As duas buscas usam o catálogo local. O caderno permite alternar o bloco entre texto, H1, H2 e H3 e imprime a versão formatada. O simulado libera a correção das novas tentativas depois que todas as respostas forem preenchidas.

### Caderno de redação

Em `/portal?secao=redacao`, abra **Escolher tema** e selecione uma edição do Enem, um concurso ou um tema seu. **Meus textos** recupera os rascunhos da preparação atual. Há um rascunho por tema e por objetivo, com várias versões.

Use **Aa** para títulos, formatação, listas, marca-texto e borracha. Selecione um trecho para mudar maiúsculas e minúsculas ou apagar. A barra também tem checklist, tabela, desfazer, refazer e modo foco. Em **Mais opções**, use **Nova folha**, **Imprimir esta folha** ou **Ocultar linhas**. O limite de 6.000 caracteres vale para o conjunto das folhas. A impressão é em A4 com 30 pautas por folha. Confira quebras de textos longos na prévia de impressão.

**Checar português** consulta o dicionário brasileiro VERO no servidor, sem chamada de IA. **Terminei** guarda a versão e libera a solicitação de correção. Cada comentário recebido fica na versão correspondente na conta ou na prévia local. Reabra a versão em **Minhas versões deste tema** sem uma nova chamada de IA. O editor usa [Tiptap](https://github.com/ueberdosis/tiptap) localmente. O dicionário está disponível sob [LGPL 3.0 ou MPL 2.0](https://github.com/wooorm/dictionaries/blob/main/dictionaries/pt/license).

## Preparação por concurso

Em **Plano de estudo**, escolha Enem ou um concurso do catálogo, indique o que quer melhorar e o que já domina, e marque os dias e o tempo disponível. O portal monta a primeira rotina sem chamar um provedor de IA e preserva as sessões já registradas quando o plano é atualizado.

Em **Configurações**, abra **Meu perfil**, **Consultar histórico** ou **Instalar aplicativo**. Agenda e plano ficam na barra lateral. Na Agenda, escolha uma semana e registre estudo, redações e simulados com assunto, quantidade e tempo. O simulado corrigido e a redação guardada também podem ser registrados pelas respectivas telas. O tutor opcional do perfil usa o histórico local para sugerir um tema. Em **Calendário do Enem** e **Pesquisar provas**, os cadernos azuis e gabaritos de 2024 a 2026 podem ser abertos no leitor do portal quando o navegador aceita o PDF incorporado da fonte.

O perfil é opcional. A assinatura mensal custa R$ 37,90. A renovação simulada exige adesão ao fim do período gratuito.

Em **Meu progresso**, o gráfico circular mostra a proporção de sessões concluídas na semana. As barras mostram o aproveitamento das últimas tentativas, com acesso à correção. A variação compara tentativas do mesmo tema, modalidade e quantidade de questões. A contagem até a prova usa a data do concurso selecionado no catálogo.

Abra um edital na agenda e selecione **Focar neste concurso**. A preparação guarda o simulado atual, tentativas concluídas, redações, rotina e assuntos do edital pelo identificador do concurso. Em **Plano de estudo**, escolha os dias da semana e a duração por dia. Registre sessões concluídas para acompanhar o progresso. Os avisos ficam dentro do portal. A seleção de um concurso que envolva uma prova dentro dos próximos 30 dias pede confirmação, preservando o histórico dos concursos.

## Apostilas e fontes

Em **Apostila digital**, o seletor de livro abre uma consulta temporária. **Usar como foco** muda a preparação do aluno. O filtro **Matéria** navega entre capítulos. **Escolher matérias e capítulos** salva a seleção por preparação e determina o conteúdo do PDF A4 e do treino da apostila. O modo foco, o zoom e o papel branco, creme ou escuro também funcionam em Notas e Redação. Os exercícios e mapas são autorais. Cada PDF tem links para consulta online, sem incorporar os arquivos das bancas. Os grifos e textos pessoais ficam no portal.

O acervo é uma seleção editorial de revisão e tem cobertura parcial. No Enem, confira o [índice de editais do Inep](https://www.gov.br/inep/pt-br/centrais-de-conteudo/legislacao/enem/), a matriz e os cadernos oficiais. Em concursos, confira o cargo, o edital e as retificações na banca. Se o aluno informar outro programa, os tópicos que não tiverem correspondência são identificados. A amostra do TJSP usa o [edital de 2026](https://documento.vunesp.com.br/documento/stream/NzkyMDQ1Nw==#page=61) e indica o [acervo de 2025](https://www.vunesp.com.br/TJSP2503) separadamente.

### PM-SP e TJSP

Em **Pesquisar concursos**, abra o edital e escolha **Focar neste concurso** para vincular o plano, a agenda e o histórico. Os capítulos de revisão, exercícios e mapas podem ser lidos no portal ou baixados em A4.

- **PM-SP Aluno-Soldado.** 26 capítulos, 28 tópicos no Mapa do edital e dois simulados autorais de 60 questões, com correção por disciplina. O acervo inclui a prova Vunesp de setembro de 2026, seu gabarito definitivo e a prova FGV de 2025. Em **Redação**, a proposta anterior da Vunesp vem com roteiro de leitura e há dois temas autorais guiados. [Edital e comunicados](https://www.vunesp.com.br/PMES2603)
- **TJSP Escrevente do Interior.** 33 capítulos, 31 tópicos no Mapa do edital e dois simulados autorais de 70 questões, com os três mínimos da objetiva indicados separadamente. O acervo inclui links para provas anteriores e o caderno e gabarito de 2025. Em **Redação**, há a proposta anterior e três temas autorais guiados. [Edital e comunicados](https://www.vunesp.com.br/TJSP2607)

O **Mapa do edital** liga cada tópico resumido aos capítulos correspondentes. As fichas e os exercícios apoiam a revisão, e os links dão acesso ao texto integral das normas. O panorama de Atualidades traz fatos de 2026 com fontes e deve ser complementado à medida que surgirem fatos novos. Na PM-SP, as outras etapas do certame são descritas no edital.

Nos dois concursos, o roteiro de redação acompanha os critérios do edital. A revisão pessoal e a consulta às versões salvas funcionam sem IA. O feedback adicional é qualitativo e depende da configuração do provedor. Os simulados autorais não reproduzem a prova futura.

**Simulados de acervo** — o Enem oferece os cadernos azuis dos dois dias de 2024, 2025 e 2026. Em PM-SP e TJSP, o botão **Iniciar prova anterior** usa o caderno 001 de setembro de 2026 e dezembro de 2025, respectivamente. A correção usa o gabarito publicado de cada caderno. Use o simulado autoral para ver os critérios do edital atual.

**Agenda e redação** — Minha rotina mostra a próxima ação e abre a apostila, o simulado e a redação do foco atual. Além dos simulados e redações finalizados, capítulos marcados como estudados aparecem como atividades. Compare duas versões do mesmo tema para ver alterações no texto. Em PM-SP e TJSP, a redação registra a avaliação inserida pelo aluno de 0 a 40 e a observação para reescrita.

**Ficha visual e versão prova** — na apostila, abra o mapa de estudo para localizar um assunto e ver as revisões vinculadas. A ficha visual reúne os seis blocos do capítulo, um lembrete e um exercício. A versão prova agrupa as questões autorais da seleção e traz o gabarito comentado ao final. Os dois formatos podem ser baixados em PDF A4. Os cadernos oficiais seguem em **Provas e guias**.

**Modo prova** — use uma questão por vez ou a lista completa. O portal guarda respostas, posição, marcações e cronômetro. **Conferir entrega** mostra as pendências antes da correção. Na correção, os atalhos levam à apostila e aos exercícios relacionados da preparação.

Para ampliar o acervo, atualize o calendário em `lib/exam-catalog.ts`, a seleção por cargo e os documentos em `lib/study-library.ts`, as lições em `lib/visual-lessons.ts` e os ícones em `app/portal/mind-map.tsx`. Registre o exercício autoral em `lib/chapter-quiz.ts`. Mantenha os IDs de capítulos, questões e propostas já publicados para preservar as tentativas e as anotações. Use um novo ID para alterações incompatíveis.

O treino de questões oficiais abre a página do caderno azul no leitor do portal. Os vínculos de ano, aplicação, caderno, língua, página e gabarito ficam em `lib/exam-history.ts`. Confira cada item contra seu gabarito, inclusive anulações. As propostas de escrita ficam em `lib/writing-topics.ts`. Rode `npm test` e `npm run build` antes de publicar.

A montagem, a leitura, o PDF e a correção objetiva funcionam sem chamada de IA. No ambiente de teste com NVIDIA, a Lumi explica trechos ou a página completa quando solicitada. A rota valida o texto contra os capítulos e não envia as anotações pessoais.

**Notícias e avisos** mostra comunicados conferidos pelo responsável do portal. A prévia lê os avisos cadastrados em `lib/study-news.ts`, com data, resumo e URL oficial. A trilha de concursos destaca avisos dos certames acompanhados. Cadastre novas publicações no arquivo ao atualizar o portal.

## Página pública

O catálogo em `/` leva aos guias `/trilhas/enem` e `/trilhas/concursos`. Essas páginas são geradas como HTML e constam em `/sitemap.xml`. O `/robots.txt` permite o Google e o OAI-SearchBot. Após publicar no domínio oficial, envie o sitemap pelo Google Search Console e confira o rastreamento. O fluxo `/assinar` mostra o plano e o estado atual do checkout.

## Sincronização e assinatura

Aplique a migração em `supabase/migrations` antes do primeiro login. Configure `SUPABASE_SECRET_KEY` apenas no servidor. A rota `/api/study/sync` usa a identidade da sessão e revisões condicionais. O limite do retrato completo é 3,5 MB. A versão de visitante permanece local e separada da conta. Se houver conflito entre aparelhos, o portal oferece uma cópia dos dados preteridos em JSON.

O checkout usa exclusivamente o Sandbox do Asaas. Configure `ASAAS_API_KEY` e `ASAAS_WEBHOOK_TOKEN` no servidor. Aponte a fila para o endereço HTTPS do deploy seguido de `/api/webhooks/asaas`, sem redirecionamento. Inclua os eventos de cobrança, reembolso, cancelamento e assinatura. Confira a entrega nos logs do Sandbox. O retorno da página de pagamento nunca concede o plano. O botão Atualizar situação em `/assinar` consulta os pagamentos junto ao provedor.

A Lumi recomenda exercícios localmente. O botão de explicação usa a NVIDIA somente para trechos da apostila. Mapas, apostilas e PDFs usam o conteúdo de `lib/visual-lessons.ts`. O download do capítulo é gerado no navegador. A experiência instalada requer internet, mas os arquivos baixados são independentes.
