const inputEl = document.getElementById('qr-input');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const clearBtn = document.getElementById('clear-btn');
const qrContainer = document.getElementById('qr-code');
const statusEl = document.getElementById('status');

let currentText = '';

function setStatus(message) {
  statusEl.textContent = message;
}

function clearQr() {
  qrContainer.innerHTML = '';
  currentText = '';
  downloadBtn.disabled = true;
}

function getQrElement() {
  return qrContainer.querySelector('canvas, img');
}

function generateQrCode() {
  const text = inputEl.value.trim();

  if (!text) {
    clearQr();
    setStatus('Please enter text or a URL to generate a QR code.');
    return;
  }

  qrContainer.innerHTML = '';
  new QRCode(qrContainer, {
    text,
    width: 260,
    height: 260,
    colorDark: '#111827',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M
  });

  currentText = text;
  downloadBtn.disabled = !getQrElement();
  setStatus('QR code generated successfully.');
}

function downloadQrCode() {
  const qrElement = getQrElement();

  if (!qrElement) {
    setStatus('Generate a QR code before downloading.');
    return;
  }

  const link = document.createElement('a');
  link.download = 'qr-code.png';

  if (qrElement.tagName.toLowerCase() === 'canvas') {
    link.href = qrElement.toDataURL('image/png');
  } else {
    link.href = qrElement.src;
  }

  link.click();
  setStatus(`Downloaded PNG for: ${currentText}`);
}

function resetAll() {
  inputEl.value = '';
  clearQr();
  setStatus('Cleared. Enter text or URL to generate a new QR code.');
  inputEl.focus();
}

generateBtn.addEventListener('click', generateQrCode);
downloadBtn.addEventListener('click', downloadQrCode);
clearBtn.addEventListener('click', resetAll);

inputEl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    generateQrCode();
  }
});

inputEl.addEventListener('input', () => {
  if (!inputEl.value.trim()) {
    clearQr();
    setStatus('');
  }
});
