const input = document.getElementById("qr-input");
const sizeSelect = document.getElementById("qr-size");
const colorInput = document.getElementById("qr-color");
const bgInput = document.getElementById("qr-bg");
const generateBtn = document.getElementById("generate-btn");
const clearBtn = document.getElementById("clear-btn");
const downloadBtn = document.getElementById("download-btn");
const result = document.getElementById("result");
const output = document.getElementById("qr-output");
const errorMsg = document.getElementById("error-msg");

let qrInstance = null;

function generateQR() {
  const text = input.value.trim();

  errorMsg.hidden = true;

  if (!text) {
    errorMsg.hidden = false;
    result.hidden = true;
    return;
  }

  const size = parseInt(sizeSelect.value, 10);
  const color = colorInput.value;
  const bg = bgInput.value;

  // Clear previous QR
  output.innerHTML = "";
  if (qrInstance) {
    qrInstance.clear();
    qrInstance = null;
  }

  qrInstance = new QRCode(output, {
    text,
    width: size,
    height: size,
    colorDark: color,
    colorLight: bg,
    correctLevel: QRCode.CorrectLevel.H,
  });

  result.hidden = false;
}

function downloadQR() {
  // QRCode.js renders either a canvas or an img depending on the browser
  const canvas = output.querySelector("canvas");
  const img = output.querySelector("img");

  if (canvas) {
    const link = document.createElement("a");
    link.download = "qrcode.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } else if (img) {
    // Fallback: draw img src into a temporary canvas
    const tmp = document.createElement("canvas");
    const size = parseInt(sizeSelect.value, 10);
    tmp.width = size;
    tmp.height = size;
    const ctx = tmp.getContext("2d");
    const image = new Image();
    image.onload = () => {
      ctx.drawImage(image, 0, 0);
      const link = document.createElement("a");
      link.download = "qrcode.png";
      link.href = tmp.toDataURL("image/png");
      link.click();
    };
    image.src = img.src;
  }
}

function clearAll() {
  input.value = "";
  output.innerHTML = "";
  result.hidden = true;
  errorMsg.hidden = true;
  qrInstance = null;
}

generateBtn.addEventListener("click", generateQR);
clearBtn.addEventListener("click", clearAll);
downloadBtn.addEventListener("click", downloadQR);

// Generate on Enter (Ctrl+Enter inside textarea)
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    generateQR();
  }
});
