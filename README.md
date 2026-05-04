# 🔐 Gerador de Senhas Seguras

Aplicação web simples para gerar senhas aleatórias e seguras com base em critérios definidos pelo usuário.

Desenvolvido como mini-projeto da disciplina de IA Generativa no Desenvolvimento de Software.

---

## 📸 Preview

> Abra o `index.html` no navegador para visualizar a aplicação.

---

## ✨ Funcionalidades

- Geração de senhas com **aleatoriedade criptográfica** (`crypto.getRandomValues`)
- Controle do **tamanho** da senha (6 a 64 caracteres)
- Seleção de critérios:
  - Letras Maiúsculas (A–Z)
  - Letras Minúsculas (a–z)
  - Números (0–9)
  - Símbolos (!@#$%...)
- **Indicador de força** da senha (Muito Fraca → Muito Forte)
- Botão de **copiar** a senha para a área de transferência
- Interface responsiva e dark theme

---

## 🚀 Como usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/gerador-senhas-seguras.git
   ```

2. Abra o arquivo `index.html` diretamente no navegador.

   > Não é necessário instalar dependências ou executar um servidor.

---

## 🗂️ Estrutura do Projeto

```
gerador-senhas-seguras/
├── index.html     # Estrutura da interface
├── style.css      # Estilos e tema visual
├── script.js      # Lógica de geração e avaliação de senhas
└── README.md      # Documentação do projeto
```

---

## 🧠 Como a IA Generativa apoiou o desenvolvimento

A IA Generativa (Claude) foi utilizada em três frentes principais:

1. **Lógica de geração**: criação da função `generateSecurePassword`, que garante ao menos um caractere de cada grupo selecionado e embaralha o resultado com Fisher-Yates usando `crypto.getRandomValues`.

2. **Interface HTML/CSS**: estruturação dos componentes, sistema de toggles, barra de força e animações.

3. **Avaliação de força**: definição dos critérios de pontuação para classificar a senha em cinco níveis.

Todas as sugestões da IA foram revisadas manualmente, testadas no navegador e ajustadas conforme necessário.

---

## 🧪 Testes manuais realizados

| Cenário | Resultado Esperado | ✅ |
|---|---|---|
| Todos os critérios marcados | Senha com maiúsculas, minúsculas, números e símbolos | ✅ |
| Apenas números marcados | Senha somente numérica | ✅ |
| Nenhum critério marcado | Alerta ao usuário | ✅ |
| Tamanho = 6 | Senha de exatamente 6 caracteres | ✅ |
| Tamanho = 64 | Senha de exatamente 64 caracteres | ✅ |
| Botão copiar | Texto copiado para clipboard + toast exibido | ✅ |
| Força "Muito Forte" | Senha longa com todos os tipos de caracteres | ✅ |

---

## 🛡️ Segurança

- Utiliza a **Web Crypto API** nativa do navegador (`crypto.getRandomValues`) — sem dependências externas
- Nenhum dado é enviado a servidores; tudo é gerado localmente no navegador

---

## 🛠️ Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+, Web Crypto API)

---

## 📄 Licença

MIT — sinta-se livre para usar, modificar e distribuir.
