/**
 * Gerador de Senhas Seguras
 * Lógica principal de geração e avaliação de força de senha.
 */

const CHARS = {
  upper:   'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower:   'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

/**
 * Gera uma senha aleatória e segura com base nos critérios selecionados.
 * Usa crypto.getRandomValues para garantir aleatoriedade criptográfica.
 * @param {number} length - Tamanho da senha
 * @param {Object} options - Critérios selecionados
 * @returns {string} Senha gerada
 */
function generateSecurePassword(length, options) {
  let charset = '';
  const required = [];

  if (options.upper)   { charset += CHARS.upper;   required.push(randomChar(CHARS.upper));   }
  if (options.lower)   { charset += CHARS.lower;   required.push(randomChar(CHARS.lower));   }
  if (options.numbers) { charset += CHARS.numbers; required.push(randomChar(CHARS.numbers)); }
  if (options.symbols) { charset += CHARS.symbols; required.push(randomChar(CHARS.symbols)); }

  if (!charset) return '';

  // Preenche o restante com chars aleatórios do charset
  const remaining = length - required.length;
  const randomPart = Array.from({ length: remaining }, () => randomChar(charset));

  // Mistura os caracteres obrigatórios com os aleatórios
  const all = [...required, ...randomPart];
  return shuffle(all).join('');
}

/**
 * Retorna um caractere aleatório de uma string usando crypto.
 */
function randomChar(str) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return str[array[0] % str.length];
}

/**
 * Embaralha um array com o algoritmo Fisher-Yates usando crypto.
 */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const j = array[0] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Avalia a força da senha com base em tamanho e diversidade de caracteres.
 * @returns {{ score: number, label: string, color: string }}
 */
function evaluateStrength(password) {
  let score = 0;

  if (password.length >= 8)  score++;
  if (password.length >= 12) score++;
  if (password.length >= 20) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    { min: 0, label: 'Muito Fraca', color: '#ff1744', pct: 10 },
    { min: 2, label: 'Fraca',       color: '#ff6d00', pct: 30 },
    { min: 4, label: 'Razoável',    color: '#ffea00', pct: 55 },
    { min: 5, label: 'Forte',       color: '#69f0ae', pct: 75 },
    { min: 6, label: 'Muito Forte', color: '#00e676', pct: 100 },
  ];

  const level = [...levels].reverse().find(l => score >= l.min) || levels[0];
  return level;
}

// ─── Handlers de UI ────────────────────────────────────────────────

function updateLength(value) {
  document.getElementById('lengthValue').textContent = value;
}

function generatePassword() {
  const length  = parseInt(document.getElementById('lengthRange').value);
  const options = {
    upper:   document.getElementById('chkUpper').checked,
    lower:   document.getElementById('chkLower').checked,
    numbers: document.getElementById('chkNumbers').checked,
    symbols: document.getElementById('chkSymbols').checked,
  };

  // Garante que ao menos uma opção está marcada
  if (!Object.values(options).some(Boolean)) {
    alert('Selecione pelo menos um critério de caracteres.');
    return;
  }

  const password = generateSecurePassword(length, options);
  const strength = evaluateStrength(password);

  // Atualiza display
  const pwText = document.getElementById('passwordText');
  pwText.style.opacity = '0';
  setTimeout(() => {
    pwText.textContent = password;
    pwText.style.opacity = '1';
  }, 100);

  // Atualiza barra de força
  const bar = document.getElementById('strengthBar');
  bar.style.width = strength.pct + '%';
  bar.style.background = strength.color;

  const lbl = document.getElementById('strengthLabel');
  lbl.textContent = strength.label;
  lbl.style.color  = strength.color;
}

function copyPassword() {
  const text = document.getElementById('passwordText').textContent;
  if (!text || text === 'Clique em Gerar') return;

  navigator.clipboard.writeText(text).then(() => {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  });
}

// Gera uma senha ao carregar a página
window.addEventListener('DOMContentLoaded', generatePassword);
