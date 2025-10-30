# Guia de Teste Exaustivo - Evolution API

## ✅ Correções Implementadas (29/10/2025)

### Problemas Corrigidos
1. **Validação do Backend**: Campo `instance` agora é obrigatório durante o salvamento
2. **Resposta Estruturada**: Endpoint de teste retorna campos `connected` e `state` em todos os cenários
3. **Tratamento de Erros**: Respostas de erro incluem estrutura completa para UI processar corretamente

### Arquivos Modificados
- `server/routes/credentials.ts`:
  - Linha 808: Validação de `instance` obrigatório
  - Linhas 318-350: Respostas estruturadas para sucesso e erro
  - Linhas 463-491: Lógica de teste com mensagens personalizadas

---

## 🧪 Cenários de Teste

### 1. Teste de Validação de Campos Obrigatórios

**Objetivo:** Verificar que todos os campos obrigatórios são validados antes de salvar

**Passos:**
1. Acesse `/configuracoes`
2. Abra a seção "Evolution API (WhatsApp)"
3. Tente salvar sem preencher nenhum campo
   - ✅ Esperado: Mensagem de erro no frontend
4. Preencha apenas URL da API
   - ✅ Esperado: Mensagem "URL da API, API Key e Nome da Instância são obrigatórios"
5. Preencha URL e API Key, mas deixe Instance vazio
   - ✅ Esperado: Mensagem "URL da API, API Key e Nome da Instância são obrigatórios"

**Validação Backend:**
```bash
# Verificar logs do servidor para ver a validação
grep "obrigatórios para Evolution API" /tmp/logs/Server_*.log
```

---

### 2. Teste de Salvamento com Dados Completos

**Objetivo:** Verificar que credenciais completas são salvas corretamente

**Passos:**
1. Preencha todos os campos:
   - **URL da API**: `http://103.199.187.145:8080` (ou sua URL)
   - **API Key**: Sua chave global do servidor Evolution
   - **Nome da Instância**: `nexus-whatsapp` (ou sua instância)
2. Clique em "Salvar Configurações"
3. ✅ Esperado: Toast de sucesso "Evolution API configurado"

**Validação Backend:**
```bash
# Verificar se credenciais foram salvas
curl http://localhost:5000/api/credentials/evolution_api \
  -H "Cookie: session_id=SEU_SESSION_ID"
```

---

### 3. Teste de Conexão - Cenário: Sucesso (WhatsApp Conectado)

**Objetivo:** Verificar resposta quando WhatsApp está conectado

**Pré-requisitos:**
- Credenciais configuradas corretamente
- Instância do WhatsApp conectada via Evolution API Manager

**Passos:**
1. Clique em "Testar Conexão"
2. Aguarde a resposta

**Resposta Esperada:**
```json
{
  "success": true,
  "connected": true,
  "state": "open",
  "instance": "nexus-whatsapp",
  "message": "✅ WhatsApp conectado! Instância \"nexus-whatsapp\" pronta para enviar mensagens."
}
```

**Validação UI:**
- ✅ Indicador verde "WhatsApp Conectado" com animação de pulso
- ✅ Mensagem "Pronto para enviar e receber mensagens"
- ✅ Toast com título "✅ Conexão perfeita!"

---

### 4. Teste de Conexão - Cenário: API OK, WhatsApp Desconectado

**Objetivo:** Verificar resposta quando API responde mas WhatsApp não está conectado

**Pré-requisitos:**
- Credenciais configuradas corretamente
- Instância do WhatsApp NÃO conectada via Evolution API Manager

**Passos:**
1. Clique em "Testar Conexão"
2. Aguarde a resposta

**Resposta Esperada:**
```json
{
  "success": true,
  "connected": false,
  "state": "close",
  "instance": "nexus-whatsapp",
  "message": "⚠️ API configurada corretamente, mas WhatsApp está close. Conecte no Evolution API Manager."
}
```

**Validação UI:**
- ✅ Indicador amarelo "WhatsApp Desconectado"
- ✅ Card com instruções de como conectar
- ✅ Toast com título "⚠️ API configurada, mas WhatsApp desconectado"

---

### 5. Teste de Conexão - Cenário: Erro (Credenciais Inválidas)

**Objetivo:** Verificar resposta quando credenciais estão incorretas

**Passos:**
1. Configure uma API Key inválida
2. Salve as configurações
3. Clique em "Testar Conexão"

**Resposta Esperada:**
```json
{
  "success": false,
  "connected": false,
  "state": "error",
  "message": "Evolution API retornou status 401: Unauthorized"
}
```

**Validação UI:**
- ✅ Toast com título "❌ Falha na conexão"
- ✅ Mensagem de erro descritiva

---

### 6. Teste de Conexão - Cenário: Erro (URL Inacessível)

**Objetivo:** Verificar resposta quando URL da API está incorreta

**Passos:**
1. Configure uma URL inválida: `http://url-inexistente.com`
2. Salve as configurações
3. Clique em "Testar Conexão"

**Resposta Esperada:**
```json
{
  "success": false,
  "connected": false,
  "state": "error",
  "message": "Erro na conexão Evolution API: fetch failed"
}
```

**Validação UI:**
- ✅ Toast com título "❌ Falha na conexão"
- ✅ Mensagem de erro descritiva

---

## 🔍 Testes Via Logs do Servidor

### Verificar Logs de Teste
```bash
# Ver logs completos do servidor
cat /tmp/logs/Server_*.log | grep -A5 "Testar conexão"

# Ver apenas erros
cat /tmp/logs/Server_*.log | grep "ERROR\|Error"

# Ver logs de credenciais
cat /tmp/logs/Server_*.log | grep "credentials"
```

### Verificar Estado da Aplicação
```bash
# Verificar se servidor está rodando
curl http://localhost:5000/health

# Testar endpoint de credenciais diretamente
curl http://localhost:5000/api/credentials/evolution_api \
  -H "Content-Type: application/json"
```

---

## 📊 Checklist de Testes Completo

### Frontend
- [ ] Validação de campos obrigatórios funciona
- [ ] Botão "Salvar" mostra feedback correto
- [ ] Botão "Testar" desabilitado quando campos vazios
- [ ] Toast de sucesso aparece ao salvar
- [ ] Toast de erro aparece em falhas
- [ ] Indicador de status atualiza corretamente
- [ ] Mensagens personalizadas aparecem em cada cenário

### Backend
- [ ] Endpoint PUT `/api/credentials/evolution_api` valida todos os campos
- [ ] Endpoint POST `/api/credentials/test/evolution_api` retorna estrutura correta
- [ ] Resposta de sucesso inclui `connected`, `state`, `instance`
- [ ] Resposta de erro inclui `success: false`, `connected: false`, `state: 'error'`
- [ ] Mensagens de erro são descritivas
- [ ] Logs do servidor registram testes

### Integração
- [ ] Credenciais salvas no banco de dados
- [ ] Credenciais recuperadas corretamente
- [ ] Teste funciona após reload da página
- [ ] Teste funciona em diferentes navegadores
- [ ] Teste funciona com diferentes estados do WhatsApp

---

## 🚀 Como Testar Localmente

### 1. Preparação
```bash
# Verificar se servidor está rodando
curl http://localhost:5000

# Verificar logs em tempo real
tail -f /tmp/logs/Server_*.log
```

### 2. Teste Manual Completo
1. Acesse `http://localhost:5000/configuracoes`
2. Faça login se necessário
3. Abra seção "Evolution API (WhatsApp)"
4. Execute todos os cenários de teste acima
5. Verifique logs do servidor após cada teste

### 3. Teste Automatizado (Opcional)
```bash
# Instalar Playwright se necessário
npm install @playwright/test

# Executar testes E2E
npm run test:e2e
```

---

## 📝 Notas Importantes

### Campos Obrigatórios
- **URL da API**: Deve começar com `http://` ou `https://`
- **API Key**: Chave GLOBAL do servidor Evolution (não da instância)
- **Nome da Instância**: Nome exato da instância configurada no Evolution

### Estados Possíveis do WhatsApp
- `open`: Conectado e pronto
- `close`: Desconectado
- `connecting`: Conectando
- `error`: Erro na conexão

### Headers Necessários
- `apikey`: Chave global do servidor Evolution
- `Content-Type`: application/json

---

## 🛠️ Troubleshooting

### Erro: "Credenciais não encontradas"
- Verifique se salvou as credenciais antes de testar
- Verifique se está logado na aplicação
- Limpe cache do navegador e tente novamente

### Erro: "URL da API inválida"
- Verifique se a URL começa com `http://` ou `https://`
- Verifique se não há espaços na URL
- Teste a URL diretamente no navegador

### Erro: "Evolution API retornou status 401"
- Verifique se a API Key está correta
- Verifique se é a chave GLOBAL (não da instância)
- Procure `AUTHENTICATION_API_KEY` no .env do servidor Evolution

### Erro: "fetch failed"
- Verifique se a URL da API está acessível
- Verifique firewall/rede
- Teste: `curl http://sua-url-evolution/instance/fetchInstances`

---

## ✅ Conclusão

Após executar todos os testes acima, você deve ter verificado que:
1. ✅ Validação de campos funciona corretamente
2. ✅ Salvamento de credenciais funciona
3. ✅ Teste de conexão retorna respostas estruturadas em todos os cenários
4. ✅ UI atualiza corretamente baseado nas respostas
5. ✅ Mensagens são claras e úteis para o usuário

**Status:** Sistema de teste Evolution API funcionando perfeitamente! ✨
