const fs = require('fs');
const path = require('path');

// Load PDF.js
const pdfjsLib = require(path.join(__dirname, 'pdf.min.js'));

// Configure worker
pdfjsLib.GlobalWorkerOptions.workerSrc = path.join(__dirname, 'pdf.worker.min.js');

async function extractTextFromPdf(pdfPath) {
    const data = new Uint8Array(fs.readFileSync(pdfPath));
    const loadingTask = pdfjsLib.getDocument({ data: data });
    const pdfDoc = await loadingTask.promise;
    
    let fullText = [];
    for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
        const page = await pdfDoc.getPage(pageNum);
        const textContent = await page.getTextContent();
        
        let lastY = null;
        let pageLines = [];
        let currentLine = '';
        
        for (const item of textContent.items) {
            if (lastY !== null && Math.abs(item.transform[5] - lastY) > 5) {
                if (currentLine.trim()) pageLines.push(currentLine.trim());
                currentLine = '';
            }
            currentLine += item.str + ' ';
            lastY = item.transform[5];
        }
        if (currentLine.trim()) pageLines.push(currentLine.trim());
        
        fullText.push(`--- PÁGINA ${pageNum} ---`);
        fullText.push(pageLines.join('\n'));
    }
    return fullText.join('\n\n');
}

function log(msg) {
    console.log(msg);
    fs.appendFileSync(path.join(__dirname, 'extract.log'), msg + '\n');
}

async function main() {
    fs.writeFileSync(path.join(__dirname, 'extract.log'), 'Started extraction...\n');
    const files = [
        'Calendario de Actividades Académicas de Grado 2026.pdf',
        'Horarios_Segundo_Cuatrimestre_2026.pdf',
        'carreras, horarios, correos y correlativas.pdf',
        'regimen_de_alumnos-unrc (1).pdf'
    ];
    
    for (const file of files) {
        const fullPath = path.join(__dirname, file);
        if (fs.existsSync(fullPath)) {
            log(`Extracting: ${file}...`);
            try {
                const text = await extractTextFromPdf(fullPath);
                const outPath = path.join(__dirname, `${file}.extracted.txt`);
                fs.writeFileSync(outPath, text, 'utf8');
                log(`Saved: ${outPath} (${text.length} chars)`);
            } catch (err) {
                log(`Error extracting ${file}: ${err.stack || err}`);
            }
        } else {
            log(`File not found: ${fullPath}`);
        }
    }
    log('Done!');
}

main();
