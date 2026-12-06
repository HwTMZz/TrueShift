// Configuration: Gemini API key and the pdf.js worker (see README)
const apiKey = "";

// pdf.js worker used by the file preview modal
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}
