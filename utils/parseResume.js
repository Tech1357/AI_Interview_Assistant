// src/utils/parseResume.js
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

export const parseResume = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async () => {
      try {
        const typedArray = new Uint8Array(reader.result);
        const loadingTask = pdfjsLib.getDocument(typedArray);
        const pdf = await loadingTask.promise;

        let fullText = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map((item) => item.str).join(" ");
          fullText += pageText + "\n";
        }

        // Extract Name, Email, Phone
        const nameMatch = fullText.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
        const emailMatch = fullText.match(/[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}/);
        const phoneMatch = fullText.match(/\b\d{10}\b/);

        if (!nameMatch || !emailMatch || !phoneMatch) {
          return reject(new Error("Could not extract basic info from PDF"));
        }

        const candidate = {
          id: Date.now().toString(),
          name: nameMatch[0],
          email: emailMatch[0],
          phone: phoneMatch[0],
          answers: [],
        };

        resolve(candidate);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsArrayBuffer(file);
  });
};
