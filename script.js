// QR code generator script
const form = document.getElementById('qr-form');
const input = document.getElementById('url');
const sizeSelect = document.getElementById('size');
const ecSelect = document.getElementById('ec');
const msg = document.getElementById('message');
const img = document.getElementById('qrcode-img');
const downloadLink = document.getElementById('download-link');
const copyBtn = document.getElementById('copy-link');
const clearBtn = document.getElementById('clear');

function isValidUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (_) {
    return false;
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) {
    msg.textContent = 'Please enter a URL.';
    msg.style.color = '';
    return;
  }
  if (!isValidUrl(value)) {
    msg.textContent = 'That doesn’t look like a valid URL. Include the protocol (https://).';
    msg.style.color = 'var(--danger)';
    return;
  }

  msg.textContent = 'Generating QR code…';
  msg.style.color = '';

  const size = parseInt(sizeSelect.value, 10) || 256;
  const ec = ecSelect.value || 'M';

  try {
    // Use the browser build of the "qrcode" package (loaded from CDN in HTML)
    // QRCode.toDataURL returns a Promise that resolves to a PNG data URL.
    const dataUrl = await QRCode.toDataURL(value, {
      errorCorrectionLevel: ec,
      width: size,
      margin: 1,
      color: {
        dark: '#000000',
        light: '#ffffff'
      }
    });

    img.src = dataUrl;
    img.style.display = 'block';
    downloadLink.href = dataUrl;
    downloadLink.download = `qrcode.png`;
    downloadLink.hidden = false;
    copyBtn.hidden = false;
    msg.textContent = 'QR code ready.';
  } catch (err) {
    console.error(err);
    msg.textContent = 'Failed to generate QR code.';
    msg.style.color = 'var(--danger)';
  }
});

copyBtn.addEventListener('click', async () => {
  if (!img.src) return;
  try {
    await navigator.clipboard.writeText(img.src);
    msg.textContent = 'Image data URL copied to clipboard.';
  } catch (err) {
    msg.textContent = 'Failed to copy to clipboard.';
  }
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  img.style.display = 'none';
  img.src = '';
  downloadLink.hidden = true;
  copyBtn.hidden = true;
  msg.textContent = '';
  input.focus();
});

// Allow quick download by clicking the button (for browsers that block synthetic clicks on anchors)
downloadLink.addEventListener('click', (e) => {
  // anchor has href, download attribute already set
});