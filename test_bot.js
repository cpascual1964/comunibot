const fs = require('fs');
const path = require('path');

// Simular entorno browser para bot.js
global.window = {};

const botCode = fs.readFileSync(path.join(__dirname, 'bot.js'), 'utf8');
eval(botCode);

const engine = global.window.cubotEngine;

async function runTests() {
    console.log('--- CARGANDO DATOS JSON ---');
    engine.data.teachers = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'teachers.json'), 'utf8'));
    engine.data.schedules = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'schedules.json'), 'utf8'));
    engine.data.curricula = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'curricula.json'), 'utf8'));
    engine.data.calendar = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'calendar.json'), 'utf8'));
    engine.data.regulations = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'regulations.json'), 'utf8'));
    engine.loaded = true;

    console.log('--- PRUEBAS AUTOMATIZADAS DE CUBOT ---\n');

    const tests = [
        {
            name: "1. Consulta de correo docente por nombre",
            query: "Decime el correo del profesor Fabián Giusiano",
            expectedContain: "fagiusiano@gmail.com"
        },
        {
            name: "2. Consulta de docentes de una asignatura",
            query: "¿Quiénes dictan Fotografía I?",
            expectedContain: "Spinazzola"
        },
        {
            name: "3. Repregunta con contexto conversacional (email del docente anterior)",
            query: "¿Y cuál es su correo?",
            expectedContain: "casaad@hum.unrc.edu.ar"
        },
        {
            name: "4. Horario de asignatura",
            query: "¿Cuál es el horario de Lenguaje y Realización Sonora?",
            expectedContain: "08:00 hs"
        },
        {
            name: "5. Evento del Calendario Académico",
            query: "¿Cuándo empieza el primer cuatrimestre 2026?",
            expectedContain: "23 de Marzo"
        },
        {
            name: "6. Correlatividades de asignatura",
            query: "¿Cuáles son las correlativas de Fotografía II?",
            expectedContain: "203"
        },
        {
            name: "7. Régimen del estudiante (asistencia)",
            query: "¿Cuál es la asistencia requerida para regularizar?",
            expectedContain: "80%"
        },
        {
            name: "8. Consulta fuera de la documentación oficial (Guardrail)",
            query: "¿Quién es el presidente de Francia?",
            expectedContain: "No encontré esa información en la documentación oficial disponible"
        }
    ];

    let passed = 0;
    for (const t of tests) {
        const res = engine.processQuery(t.query);
        console.log(`[TEST] ${t.name}`);
        console.log(`> Pregunta: "${t.query}"`);
        console.log(`> Respuesta:\n${res.text}`);
        if (res.source) console.log(`> Fuente: ${res.source}`);
        
        if (res.text.includes(t.expectedContain)) {
            console.log(`✅ APROBADO\n`);
            passed++;
        } else {
            console.log(`❌ FALLÓ (Se esperaba que contuviera "${t.expectedContain}")\n`);
        }
    }

    console.log(`=== RESULTADO FINAL: ${passed}/${tests.length} PRUEBAS EXITOSAS ===`);
}

runTests();
