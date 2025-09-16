// Sélection des éléments
const lengthInput = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const output = document.getElementById('output');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const regenerateBtn = document.getElementById('regenerateBtn');

lengthInput.addEventListener('input', () => {
  lengthValue.textContent = lengthInput.value;
});

// Fonctions utilitaires
function getRandomInt(max) {
  // Utilise crypto si possible (meilleure sécurité)
  if (window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
  }
  return Math.floor(Math.random() * max);
}

function generatePassword() {
  const length = parseInt(lengthInput.value, 10);
  const useLower = document.getElementById('lowercase').checked;
  const useUpper = document.getElementById('uppercase').checked;
  const useNumbers = document.getElementById('numbers').checked;
  const useSymbols = document.getElementById('symbols').checked;

  let chars = '';
  if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (useNumbers) chars += '0123456789';
  if (useSymbols) chars += '!@#$%^&*()-_+=[]{}<>?,.';

  if (!chars) {
    alert('Choisis au moins un type de caractère.');
    return;
  }

  let pass = '';
  for (let i = 0; i < length; i++) {
    pass += chars.charAt(getRandomInt(chars.length));
  }
  output.value = pass;
  return pass;
}

generateBtn.addEventListener('click', generatePassword);

copyBtn.addEventListener('click', async () => {
  if (!output.value) {
    alert('Génère d’abord un mot de passe.');
    return;
  }
  try {
    await navigator.clipboard.writeText(output.value);
    copyBtn.textContent = 'Copié ✓';
    setTimeout(() => (copyBtn.textContent = 'Copier'), 1500);
  } catch (err) {
    // Fallback : sélection + execCommand (fonctionne parfois)
    output.select();
    document.execCommand('copy');
    copyBtn.textContent = 'Copié';
    setTimeout(() => (copyBtn.textContent = 'Copier'), 1500);
  }
});

regenerateBtn.addEventListener('click', () => {
  // remets les valeurs par défaut et vide le champ
  lengthInput.value = 12;
  lengthValue.textContent = 12;
  document.getElementById('lowercase').checked = true;
  document.getElementById('uppercase').checked = true;
  document.getElementById('numbers').checked = true;
  document.getElementById('symbols').checked = true;
  output.value = '';
});
