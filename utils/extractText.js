const PDFParser = require('pdf2json');

const extractText = (buffer) => {
  return new Promise((resolve, reject) => {
    if (!buffer || buffer.length === 0) {
      return reject(new Error('Uploaded PDF is empty.'));
    }

    const header = buffer.subarray(0, 5).toString();
    if (header !== '%PDF-') {
      return reject(new Error('Invalid file. Please upload a genuine PDF.'));
    }

    const pdfParser = new PDFParser(null, 1);

    pdfParser.on('pdfParser_dataError', (errData) => {
      const msg = errData?.parserError || 'Failed to parse PDF';
      reject(new Error(`PDF extraction failed: ${msg}`));
    });

    pdfParser.on('pdfParser_dataReady', (pdfData) => {
      // 1. Try built-in raw text extraction
      let text = (pdfParser.getRawTextContent() || '').trim();

      // 2. Fallback: read text tokens directly from pdfData.Pages
      if (!text && pdfData?.Pages?.length) {
        const parts = [];
        for (const page of pdfData.Pages) {
          for (const item of page.Texts || []) {
            for (const run of item.R || []) {
              if (run.T) {
                try {
                  parts.push(decodeURIComponent(run.T));
                } catch {
                  parts.push(run.T);
                }
              }
            }
          }
        }
        text = parts.join(' ').trim();
      }

      if (!text) {
        return reject(new Error('PDF extraction failed: PDF contains no extractable text. OCR may be required.'));
      }

      console.log(`Extracted ${text.length} characters from PDF`);
      resolve(text);
    });

    pdfParser.parseBuffer(buffer);
  });
};

module.exports = extractText;