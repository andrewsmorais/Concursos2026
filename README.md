# Trilha da Prova • prévia local
Instale Node.js 24 LTS. Extraia o ZIP e abra a pasta trilhadaprova no VS Code.
No terminal dessa pasta, execute npm ci e depois npm run dev.
Abra http://localhost:3000. Encerre com Ctrl+C.

A demonstração funciona sem chaves. Não há integração externa, persistência ou pagamento.
O arquivo .env.local vem com campos vazios. Se necessário, copie .env.example para .env.local.
Somente NEXT_PUBLIC_ pode ficar exposto ao navegador. Não adicione esse prefixo a segredos.
Ao inserir chaves do Asaas, escape cada dólar com uma barra invertida (\$) no .env.local.
Use somente o Sandbox para desenvolvimento. Reinicie o servidor após editar variáveis.
Não envie .env.local, a pasta preenchida ou capturas das chaves ao GitHub ou ao chat.
Para implantação, configure as variáveis separadamente na Vercel.
