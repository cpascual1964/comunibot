const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// 1. TEACHERS DATA (Directorio Docente)
const teachers = [
    {
        name: "Altamirano, Marcos David",
        dni: "25.490.702",
        email: "altamiranomarcos@gmail.com",
        role: "Docente Titular / JTP",
        subjects: ["214 - Taller de Producción y Realización Audiovisual", "250 - Guion y Narrativa", "255 - Producción Audiovisual", "256 - Taller de Realización II", "262 - Taller de Realización Documental"]
    },
    {
        name: "Antúnez, Damián H.",
        dni: "23.572.258",
        email: "antunezdam@gmail.com",
        role: "Docente Titular",
        subjects: ["209 - Historia Sociopolítica Contemporánea", "229 - Historia y Crítica del Pensamiento Político y Económico", "293 - Comunicación y Desarrollo Social"]
    },
    {
        name: "Asaad, Elías Claudio Roberto",
        dni: "16.529.949",
        email: "casaad@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["203 - Fotografía I", "252 - Análisis del Discurso Audiovisual", "254 - Comunicación Digital Interactiva", "258 - Taller de Realización III", "259 - Taller de Producción Interactiva para Redes", "268 - Taller de Análisis, Integración y Práctica III", "269 - Taller de Análisis, Integración y Práctica IV", "299 - Organizaciones y Gestión de Redes", "307 - Problemática del Campo Profesional"]
    },
    {
        name: "Audrito, Gloria Denise",
        dni: "18.369.278",
        email: "deniseunrc@gmail.com",
        role: "Docente Titular / Colaboradora",
        subjects: ["263 - Taller de Comunicación Publicitaria", "221 - Taller de Prod. Periodística Prensa y Digital (Colaboradora)", "235 - Taller de Prod. Periodística Televisiva (Colaboradora)", "236 - Taller de Periodismo Multimedia (Colaboradora)"]
    },
    {
        name: "Balboa, María Marta",
        dni: "26.708.812",
        email: "mariamartabalboa@gmail.com",
        role: "Docente Titular",
        subjects: ["204 - Estructuras y Dinámicas de la Sociedad Contemporánea", "282 - Introducción a la Comunicación Organizacional", "285 - Comunicación en las Organizaciones", "286 - Comunicación, Empresa y Sistema Productivo", "288 - Taller de Análisis, Integración y Práctica III (Colaboradora)"]
    },
    {
        name: "Bosco, Marcela Lis",
        dni: "24.443.164",
        email: "mbosco@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["205 - Lenguajes y Discursividad Social", "226 - Taller de Análisis, Integración y Práctica III (Periodismo)", "201 - Lengua y Comunicación (Colaboradora)", "232 - Problemas y Debates en Estudios de Comunicación (Colaboradora)"]
    },
    {
        name: "Callejón, Pablo",
        dni: "26.305.674",
        email: "callejonpablo@yahoo.com.ar",
        role: "Docente Titular / Colaborador",
        subjects: ["235 - Taller de Producción Periodística Televisiva", "217 - Taller de Prod. y Real. Radiofónica (Colaborador)", "228 - Taller de Prod. Periodística Radiofónica (Colaborador)", "247 - Taller de Prod. y Real. Radiofónica (Colaborador)"]
    },
    {
        name: "Campi, Victoria",
        dni: "34.884.407",
        email: "vickycampi.vc@gmail.com",
        role: "Docente Colaboradora",
        subjects: ["248 - Producción en Sonido y Musicalización (Colaboradora)", "249 - Taller de Realización I (Colaboradora)"]
    },
    {
        name: "Cantú, Ariadna Laura",
        dni: "21.738.455",
        email: "acantu@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["225 - Economía y Política de la Comunicación", "232 - Problemas y Debates en Estudios de Comunicación", "6139 - Metodología de la Investigación Social I", "6157 - Comunicación y Cultura"]
    },
    {
        name: "Carniglia, Edgardo Luis",
        dni: "12.630.697",
        email: "ecarniglia@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["280 - Taller de Análisis, Integración y Práctica I (Institucional)", "301 - Comunicación y Desarrollo Urbano", "303 - Comunicación Estratégica", "6143 - Teoría del Desarrollo", "6156 - Seminario de Grado"]
    },
    {
        name: "Casaux, Carolina",
        dni: "43.810.620",
        email: "mccasaux@hum.unrc.edu.ar",
        role: "Docente Colaboradora",
        subjects: ["202 - Introducción a los Procesos Tecnológicos (Colaboradora)"]
    },
    {
        name: "Coleff, Amir",
        dni: "37.166.656",
        email: "amircoleff@gmail.com",
        role: "Docente Colaborador",
        subjects: ["205 - Lenguajes y Discursividad Social (Colaborador)", "224 - Dimensiones Culturales de la Comunicación (Colaborador)"]
    },
    {
        name: "Da Costa, Osvaldo José",
        dni: "13.955.280",
        email: "odacosta@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["201 - Lengua y Comunicación", "217 - Taller de Prod. y Real. Radiofónica (Periodismo)", "228 - Taller de Prod. Periodística Radiofónica", "210 - Historia del Periodismo", "247 - Taller de Prod. y Real. Radiofónica (Audiovisual/Institucional)"]
    },
    {
        name: "Demarchi, Paola Vanesa",
        dni: "30.538.215",
        email: "paolademarchi@gmail.com",
        role: "Docente Titular",
        subjects: ["233 - Problemática del Campo Profesional (Periodismo)", "234 - Taller de Análisis, Integración y Práctica IV (Periodismo)", "200 - Introducción a la Teoría de la Comunicación (Colaboradora)", "225 - Economía y Política de la Comunicación (Colaboradora)", "6144 - Metodología de la Investigación Social II (Colaboradora)"]
    },
    {
        name: "Evaristi, Franco",
        dni: "27.424.916",
        email: "Francoevaristi@hotmail.com",
        role: "Docente Titular / Colaborador",
        subjects: ["240 - Periodismo Cultural y de Espectáculos", "206 - Géneros y Redacción Periodísticas (Colaborador)", "207 - Taller de Análisis, Int. y Práctica I (Colaborador)", "228 - Taller de Prod. Periodística Radiofónica (Colaborador)"]
    },
    {
        name: "Fara, Alejandro Bautista",
        dni: "21.406.993",
        email: "alejandrofara@yahoo.com.ar",
        role: "Docente Titular",
        subjects: ["230 - Periodismo de Análisis y Opinión", "242 - Periodismo Internacional", "219 - Producción Periodística (Colaborador)", "220 - Taller de Periodismo Informativo (Colaborador)"]
    },
    {
        name: "Galimberti, Silvina Analía",
        dni: "29.347.801",
        email: "silvinagalimberti@yahoo.com.ar",
        role: "Docente Titular / Colaboradora",
        subjects: ["291 - Comunicación Comunitaria", "6128 - Comunicación y Desarrollo", "213 - Dimensiones Subjetivas de la Comunicación (Colaboradora)", "215 - Gestión de Proyectos Comunicacionales (Colaboradora)", "295 - Taller de Análisis, Integración y Práctica IV (Colaboradora)"]
    },
    {
        name: "Giusiano, Fabián Luis",
        dni: "30.310.600",
        email: "fagiusiano@gmail.com",
        role: "Docente Titular",
        subjects: ["246 - Lenguaje y Realización Sonora", "248 - Producción en Sonido y Musicalización", "257 - Taller de Radio", "247 - Taller de Prod. y Real. Radiofónica (Colaborador)", "266 - Taller de Análisis, Int. y Práctica I (Colaborador)"]
    },
    {
        name: "González, Virginia",
        dni: "No disponible",
        email: "vgonzalez@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["281 - Inglés (Materia común de 5to año)"]
    },
    {
        name: "Grünig, Ana Karen",
        dni: "32.680.438",
        email: "karengrunig@gmail.com",
        role: "Docente Colaboradora",
        subjects: ["214 - Taller de Prod. y Real. Audiovisual (Colaboradora)", "216 - Taller de Prod. y Real. Televisiva (Colaboradora)", "252 - Análisis del Discurso Audiovisual (Colaboradora)", "269 - Taller de Análisis, Int. y Práctica IV (Colaboradora)"]
    },
    {
        name: "Hirch, Lucas",
        dni: "30.771.265",
        email: "lucashirch@gmail.com",
        role: "Docente Colaborador",
        subjects: ["209 - Historia Sociopolítica Contemporánea (Colaborador)", "223 - Análisis del Discurso (Colaborador)", "229 - Historia y Crítica del Pensamiento Político y Económico (Colaborador)", "6138 - Ética, Comunicación y Derecho (Colaborador)"]
    },
    {
        name: "Hurtado, Agustín",
        dni: "33.359.705",
        email: "agustinhurtado88@gmail.com",
        role: "Docente Titular",
        subjects: ["206 - Géneros y Redacción Periodísticas", "207 - Taller de Análisis, Int. y Práctica I (Periodismo)", "221 - Taller de Prod. Periodística Prensa y Digital", "236 - Taller de Periodismo Multimedia", "244 - Periodismo Deportivo"]
    },
    {
        name: "Kenbel, Claudia Alejandra",
        dni: "28.813.597",
        email: "claudiakenbel@yahoo.com.ar",
        role: "Docente Titular",
        subjects: ["287 - Comunicación Pública"]
    },
    {
        name: "Leiggener, Carlos",
        dni: "31.840.525",
        email: "carlosleiggener@hum.unrc.edu.ar",
        role: "Docente Titular / Colaborador",
        subjects: ["239 - Periodismo Económico", "227 - Periodismo de Investigación (Colaborador)", "230 - Periodismo de Análisis y Opinión (Colaborador)"]
    },
    {
        name: "Milani, María Teresa",
        dni: "24.521.796",
        email: "mmilani@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["224 - Dimensiones Culturales de la Comunicación", "266 - Taller de Análisis, Int. y Práctica I (Audiovisual)", "6139 - Metodología de la Investigación Social I (Colaboradora)"]
    },
    {
        name: "Molina, Susana Beatriz",
        dni: "21.864.956",
        email: "susanabeatrizmolina@gmail.com",
        role: "Docente Titular",
        subjects: ["210 - Historia del Periodismo", "243 - Periodismo Institucional", "6138 - Ética, Comunicación y Derecho", "226 - Taller de Análisis, Int. y Práctica III (Colaboradora)", "231 - Diseño Editorial (Colaboradora)"]
    },
    {
        name: "Monteiro, Ramón",
        dni: "14.624.584",
        email: "rmonteiro@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["212 - Dimensiones Sociales de la Comunicación", "283 - Taller de Análisis, Int. y Práctica II (Institucional)", "284 - Sociología de las Organizaciones", "297 - Comunicación Política"]
    },
    {
        name: "Pascual, Carlos",
        dni: "16.991.690",
        email: "cpascual@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["202 - Introducción a los Procesos Tecnológicos", "231 - Diseño Editorial", "251 - Tecnología Digital", "296 - Producción Comunicacional para la Intervención", "6159 - Taller de Diseño Gráfico", "258 - Taller de Realización III (Colaborador)"]
    },
    {
        name: "Quiroga, César Rafael",
        dni: "18.432.589",
        email: "cquiroga@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["213 - Dimensiones Subjetivas de la Comunicación", "289 - Análisis Institucional", "298 - Comunicación en el Tercer Sector", "291 - Comunicación Comunitaria (Colaborador)"]
    },
    {
        name: "Rojo, Guillermo",
        dni: "16.046.180",
        email: "grojo@exa.unrc.edu.ar",
        role: "Docente Colaborador",
        subjects: ["237 - Opinión Pública (Colaborador)"]
    },
    {
        name: "Rosa, Claudio Ariel",
        dni: "23.266.298",
        email: "elclaurosa@gmail.com",
        role: "Docente Titular",
        subjects: ["216 - Taller de Prod. y Real. Televisiva", "247 - Taller de Prod. y Real. Radiofónica", "253 - Producción Televisiva", "255 - Producción Audiovisual", "267 - Taller de Análisis, Int. y Práctica II (Audiovisual)", "250 - Guion y Narrativa (Colaborador)"]
    },
    {
        name: "Rusconi, Carlos Alberto",
        dni: "20.589.215",
        email: "crusconi@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["200 - Introducción a la Teoría de la Comunicación", "223 - Análisis del Discurso", "237 - Opinión Pública", "260 - Taller de Imagen Publicitaria", "6144 - Metodología de la Investigación Social II", "207 - Taller de Análisis, Int. y Práctica I (Colaborador)", "234 - Taller de Análisis, Int. y Práctica IV (Colaborador)"]
    },
    {
        name: "Savino, Ana Carolina",
        dni: "24.333.261",
        email: "anacarolinasavino@gmail.com",
        role: "Docente Colaboradora",
        subjects: ["203 - Fotografía I (Colaboradora)", "208 - Fotografía II (Colaboradora)", "252 - Análisis del Discurso Audiovisual (Colaboradora)"]
    },
    {
        name: "Schiavo, Carina",
        dni: "42.695.280",
        email: "cschiavo@hum.unrc.edu.ar",
        role: "Docente Colaboradora",
        subjects: ["202 - Introducción a los Procesos Tecnológicos (Colaboradora)", "222 - Comunicación Visual (Colaboradora)", "251 - Tecnología Digital (Colaboradora)"]
    },
    {
        name: "Spinazzola, María Marta",
        dni: "27.548.081",
        email: "mspinazzola@hum.unrc.edu.ar",
        role: "Docente Titular",
        subjects: ["208 - Fotografía II", "222 - Comunicación Visual", "249 - Taller de Realización I", "203 - Fotografía I (Colaboradora)"]
    },
    {
        name: "Steigerwald, Alejandra",
        dni: "17.576.832",
        email: "asteigerwald@hum.unrc.edu.ar",
        role: "Docente Colaboradora",
        subjects: ["201 - Lengua y Comunicación (Colaboradora)", "212 - Dimensiones Sociales de la Comunicación (Colaboradora)", "221 - Taller de Prod. Periodística Prensa y Digital (Colaboradora)", "283 - Taller de Análisis, Int. y Práctica II (Colaboradora)", "284 - Sociología de las Organizaciones (Colaboradora)"]
    },
    {
        name: "Thüer, Sebastian Luis",
        dni: "25.698.659",
        email: "sthuer@hum.unrc.edu.ar",
        role: "Docente Colaborador",
        subjects: ["251 - Tecnología Digital (Colaborador)", "254 - Comunicación Digital Interactiva (Colaborador)", "259 - Taller de Prod. Interactiva para Redes (Colaborador)"]
    },
    {
        name: "Vaca Narvaja, Hernán",
        dni: "20.380.223",
        email: "hernanvacanarvaja@gmail.com",
        role: "Docente Titular",
        subjects: ["218 - Taller de Análisis, Int. y Práctica II (Periodismo)", "219 - Producción Periodística", "220 - Taller de Periodismo Informativo", "227 - Periodismo de Investigación", "238 - Periodismo Político"]
    },
    {
        name: "Yañez, Paulina Celia",
        dni: "31.104.378",
        email: "paulinacyanez@gmail.com",
        role: "Docente Titular",
        subjects: ["215 - Gestión de Proyectos Comunicacionales", "288 - Taller de Análisis, Int. y Práctica III", "290 - Planeamiento de la Comunicación", "292 - Métodos y Herr. del Trabajo en Com. Inst.", "294 - Problemática del Campo Profesional (Institucional)", "295 - Taller de Análisis, Int. y Práctica IV", "6153 - Comunicación y Marketing", "6158 - Planeamiento"]
    }
];

// 2. SCHEDULES DATA (Horarios de Cursado 2° Cuatrimestre 2026)
const schedules = [
    // Primer Año
    { subject: "Lenguaje y Realización Sonora", code: "246", year: "1er Año", career: "Audiovisual", days: [{ day: "Lunes", times: ["08:00 hs", "12:00 hs"] }, { day: "Miércoles", times: ["08:00 hs"] }] },
    { subject: "Taller de Análisis, Integración y Práctica I (Experiencias)", code: "266 / 207 / 280", year: "1er Año", career: "Todas", days: [{ day: "Lunes", times: ["10:00 hs (Audiovisual A)"] }, { day: "Jueves", times: ["14:00 hs (Periodismo)"] }, { day: "Jueves", times: ["18:00 hs (Institucional)"] }] },
    { subject: "Lenguajes y Discursividad Social", code: "205", year: "1er Año", career: "Común (3 carreras)", days: [{ day: "Lunes", times: ["14:00 hs"] }, { day: "Martes", times: ["14:00 hs"] }] },
    { subject: "Géneros y Redacción Periodística", code: "206", year: "1er Año", career: "Común", days: [{ day: "Lunes", times: ["16:00 hs"] }, { day: "Miércoles", times: ["16:00 hs"] }] },
    { subject: "Fotografía II", code: "208", year: "1er Año", career: "Audiovisual", days: [{ day: "Martes", times: ["10:00 hs (Teórico)"] }, { day: "Jueves", times: ["10:00 hs", "12:00 hs (Práctico)"] }] },
    { subject: "Lengua y Comunicación", code: "201", year: "1er Año", career: "Común (3 carreras)", days: [{ day: "Martes", times: ["16:00 hs", "18:00 hs"] }] },
    { subject: "Comunicación Visual", code: "222", year: "1er Año", career: "Audiovisual / Periodismo / Institucional", days: [{ day: "Miércoles", times: ["10:00 hs (Teórico)"] }, { day: "Viernes", times: ["12:00 hs (Práctico)"] }] },
    { subject: "Introducción a la Teoría de la Comunicación", code: "200", year: "1er Año", career: "Común", days: [{ day: "Miércoles", times: ["13:00 hs"] }] },
    { subject: "Teoría del Desarrollo", code: "6143", year: "1er Año", career: "Institucional", days: [{ day: "Miércoles", times: ["18:00 hs"] }, { day: "Jueves", times: ["16:00 hs"] }] },
    { subject: "Teoría e Historia del Periodismo", code: "210", year: "1er Año", career: "Periodismo", days: [{ day: "Viernes", times: ["10:00 hs"] }] },

    // Segundo Año
    { subject: "Taller de Producción y Realización Televisiva", code: "216", year: "2do Año", career: "Común", days: [{ day: "Lunes", times: ["12:00 hs"] }, { day: "Martes", times: ["14:00 hs"] }] },
    { subject: "Dimensiones Sociales de la Comunicación", code: "212", year: "2do Año", career: "Común", days: [{ day: "Lunes", times: ["14:00 hs"] }, { day: "Miércoles", times: ["16:00 hs"] }] },
    { subject: "Comunicación en las Instituciones", code: "285", year: "2do Año", career: "Institucional", days: [{ day: "Lunes", times: ["16:00 hs"] }] },
    { subject: "Taller de Análisis, Integración y Práctica II (Contextos)", code: "218 / 267 / 283", year: "2do Año", career: "Todas", days: [{ day: "Martes", times: ["12:00 hs (Audiovisual)"] }, { day: "Martes", times: ["12:00 hs (Periodismo)"] }, { day: "Miércoles", times: ["12:00 hs (Institucional)"] }] },
    { subject: "Gestión de Proyectos Comunicacionales", code: "215", year: "2do Año", career: "Común", days: [{ day: "Martes", times: ["16:00 hs (Profs. Galimberti / Pugliese)"] }, { day: "Miércoles", times: ["14:00 hs"] }] },
    { subject: "Tecnología Digital A", code: "251", year: "2do Año", career: "Audiovisual", days: [{ day: "Miércoles", times: ["10:00 hs"] }, { day: "Jueves", times: ["12:00 hs"] }] },
    { subject: "Tecnología Digital B", code: "251", year: "2do Año", career: "Audiovisual", days: [{ day: "Jueves", times: ["14:00 hs"] }, { day: "Viernes", times: ["14:00 hs"] }] },
    { subject: "Taller de Producción Periodística para Prensa y Digital", code: "221", year: "2do Año", career: "Periodismo", days: [{ day: "Jueves", times: ["09:00 hs"] }] },
    { subject: "Comunicación, Empresa y Sistema Productivo", code: "286", year: "2do Año", career: "Institucional", days: [{ day: "Jueves", times: ["10:00 hs"] }] },

    // Tercer Año
    { subject: "Métodos y Herramientas del Trabajo en Comunicación Institucional", code: "292", year: "3er Año", career: "Institucional", days: [{ day: "Lunes", times: ["10:00 hs"] }] },
    { subject: "Periodismo de Análisis y Opinión", code: "230", year: "3er Año", career: "Periodismo", days: [{ day: "Lunes", times: ["12:00 hs (Prof. Fara)"] }, { day: "Miércoles", times: ["12:00 hs (Prof. Fara)"] }] },
    { subject: "Producción Televisiva", code: "253", year: "3er Año", career: "Audiovisual", days: [{ day: "Lunes", times: ["14:00 hs (Prof. Rosa)"] }, { day: "Miércoles", times: ["14:00 hs (Prof. Rosa)"] }] },
    { subject: "Análisis del Discurso Audiovisual", code: "252", year: "3er Año", career: "Audiovisual", days: [{ day: "Martes", times: ["09:00 hs (Profs. Asaad, Grüning, Savino)"] }] },
    { subject: "Comunicación y Desarrollo Social", code: "293", year: "3er Año", career: "Institucional", days: [{ day: "Martes", times: ["10:00 hs (Prof. Antúnez)"] }] },
    { subject: "Diseño Editorial - Periodismo", code: "231", year: "3er Año", career: "Periodismo", days: [{ day: "Martes", times: ["10:00 hs (Prof. Molina)"] }, { day: "Viernes", times: ["10:00 hs (Prof. Pascual)"] }] },
    { subject: "Metodología de la Investigación I", code: "6139", year: "3er Año", career: "Común", days: [{ day: "Martes", times: ["13:00 hs (Prof. Cantú)"] }] },
    { subject: "Economía y Política de la Comunicación", code: "225", year: "3er Año", career: "Común", days: [{ day: "Martes", times: ["16:00 hs (Prof. Cantú)"] }, { day: "Jueves", times: ["14:00 hs (Prof. Cantú)"] }] },
    { subject: "Taller de Análisis, Integración y Práctica III", code: "226 / 254 / 288", year: "3er Año", career: "Todas", days: [{ day: "Miércoles", times: ["10:00 hs (Periodismo - Prof. Bosco)"] }, { day: "Jueves", times: ["10:00 hs (Cód. 254 - Prof. Asaad)"] }, { day: "Viernes", times: ["14:00 hs (Institucional - Prof. Balboa)"] }] },
    { subject: "Comunicación Comunitaria", code: "291", year: "3er Año", career: "Institucional", days: [{ day: "Miércoles", times: ["16:00 hs (Prof. Galimberti)"] }] },
    { subject: "Taller de Producción Periodística Radiofónica", code: "228", year: "3er Año", career: "Periodismo", days: [{ day: "Jueves", times: ["16:00 hs (Prof. Da Costa)"] }, { day: "Viernes", times: ["12:00 hs (Prof. Da Costa)"] }] },
    { subject: "Análisis Institucional", code: "289", year: "3er Año", career: "Institucional", days: [{ day: "Jueves", times: ["16:00 hs (Prof. Quiroga)"] }] },

    // Cuarto Año
    { subject: "Periodismo Económico", code: "239 / 259", year: "4to Año", career: "Periodismo", days: [{ day: "Lunes", times: ["10:00 hs (Prof. Leiggener)"] }, { day: "Miércoles", times: ["14:00 hs (Prof. Leiggener)"] }] },
    { subject: "Taller de Análisis, Integración y Práctica IV (Audiovisual)", code: "269", year: "4to Año", career: "Audiovisual", days: [{ day: "Lunes", times: ["10:00 hs (Profs. Asaad, Grüning)"] }] },
    { subject: "Periodismo Político", code: "238", year: "4to Año", career: "Periodismo", days: [{ day: "Lunes", times: ["12:00 hs (Prof. Vaca Narvaja)"] }, { day: "Jueves", times: ["14:00 hs (Prof. Vaca Narvaja)"] }] },
    { subject: "Taller de Realización 3 (Campaña)", code: "258", year: "4to Año", career: "Audiovisual", days: [{ day: "Lunes", times: ["12:00 hs (Profs. Asaad, Pascual, Petenatti)"] }, { day: "Miércoles", times: ["14:00 hs (Profs. Asaad, Pascual, Petenatti)"] }] },
    { subject: "Opinión Pública", code: "237", year: "4to Año", career: "Periodismo", days: [{ day: "Lunes", times: ["14:00 hs"] }, { day: "Martes", times: ["16:00 hs"] }] },
    { subject: "Diseño Editorial - Audiovisual", code: "231", year: "4to Año", career: "Audiovisual", days: [{ day: "Lunes", times: ["14:00 hs (Prof. Molina)"] }, { day: "Lunes", times: ["16:00 hs (Profs. Pascual / Molina)"] }] },
    { subject: "Ética, Comunicación y Derecho", code: "6138", year: "4to Año", career: "Común", days: [{ day: "Lunes", times: ["16:00 hs (Profs. Molina, Hirch)"] }, { day: "Miércoles", times: ["16:00 hs (Profs. Molina, Hirch)"] }] },
    { subject: "Taller de Periodismo Multimedia", code: "236", year: "4to Año", career: "Periodismo", days: [{ day: "Martes", times: ["10:00 hs (Profs. Hurtado, Audrito)"] }] },
    { subject: "Taller de Análisis, Integración y Práctica IV (Institucional)", code: "295", year: "4to Año", career: "Institucional", days: [{ day: "Martes", times: ["10:00 hs (Profs. Yañez, Galimberti)"] }] },
    { subject: "REDES - Audiovisual / Institucional", code: "299 / 259", year: "4to Año", career: "Audiovisual / Institucional", days: [{ day: "Martes", times: ["14:00 hs (Profs. Asaad, Thüer)"] }, { day: "Jueves", times: ["16:00 hs (Profs. Asaad, Thüer)"] }] },
    { subject: "Producción Comunicacional para la Intervención", code: "296", year: "4to Año", career: "Institucional", days: [{ day: "Miércoles", times: ["10:00 hs (Prof. Pascual)"] }, { day: "Jueves", times: ["12:00 hs (Prof. Pascual)"] }] },
    { subject: "Comunicación para el Tercer Sector", code: "298", year: "4to Año", career: "Institucional", days: [{ day: "Jueves", times: ["09:00 hs (Prof. Quiroga)"] }] },
    { subject: "Periodismo Internacional", code: "242", year: "4to Año", career: "Periodismo", days: [{ day: "Jueves", times: ["10:00 hs (Prof. Fara)"] }] },
    { subject: "Taller de Análisis, Integración y Práctica IV (Periodismo)", code: "234", year: "4to Año", career: "Periodismo", days: [{ day: "Jueves", times: ["16:00 hs (Prof. Demarchi)"] }] },

    // Quinto Año
    { subject: "Práctica de la Investigación en Comunicación", code: "6156", year: "5to Año", career: "Común", days: [{ day: "Lunes", times: ["16:00 hs"] }] },
    { subject: "Planeamiento", code: "6158", year: "5to Año", career: "Institucional", days: [{ day: "Martes", times: ["16:00 hs (Prof. Yañez)"] }] },
    { subject: "Comunicación y Desarrollo", code: "6128", year: "5to Año", career: "Institucional", days: [{ day: "Miércoles", times: ["14:00 hs (Prof. Silvina Galimberti)"] }] },
    { subject: "Comunicación y Cultura", code: "6157", year: "5to Año", career: "Común", days: [{ day: "Jueves", times: ["14:00 hs (Prof. Ariadna Cantú)"] }] }
];

// 3. CURRICULA DATA (Planes de Estudio)
const curricula = {
    careers: [
        { code: "58", name: "Licenciatura en Diseño, Producción y Realización Audiovisual", plan: "Plan 2021" },
        { code: "57", name: "Licenciatura en Periodismo", plan: "Plan 2021" },
        { code: "59", name: "Licenciatura en Comunicación Institucional y Desarrollo", plan: "Plan 2021" }
    ],
    rules: {
        regularCondition: "Condición [R] (Regularizada): Habilita a CURSAR la asignatura correlativa superior. Requiere 80% de asistencia y parciales aprobados.",
        approvedCondition: "Condición [A] (Aprobada): Habilita a RENDIR el examen final de la asignatura correlativa. Se obtiene por examen final o promoción.",
        finalThesisRequirement: "Trabajo Final de Licenciatura: Requiere la aprobación [A] de todas las materias de 1.º a 4.º año."
    },
    subjects: [
        // Audiovisual (Cód. 58)
        { code: "202", name: "Introducción a los Procesos Tecnológicos", term: "1er Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Pascual, Carlos", "Schiavo, Carina", "Casaux, Carolina"] },
        { code: "203", name: "Fotografía I", term: "1er Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Asaad, Elías Claudio Roberto", "Spinazzola, María Marta", "Savino, Ana Carolina", "Petenatti, Camila"] },
        { code: "204", name: "Estructuras y Dinámicas de la Soc. Contemp.", term: "1er Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Balboa, María Marta"] },
        { code: "246", name: "Lenguaje y Realización Sonora", term: "1er Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Giusiano, Fabián Luis"] },
        { code: "205", name: "Lenguajes y Discursividad Social", term: "2do Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Bosco, Marcela Lis", "Coleff, Amir"] },
        { code: "206", name: "Géneros y Redacción Periodísticas", term: "2do Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: ["203 [R]"], prereqRendir: ["203 [A]"], teachers: ["Hurtado, Agustín", "Evaristi, Franco"] },
        { code: "208", name: "Fotografía II", term: "2do Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: ["203 [R]"], prereqRendir: ["203 [A]"], teachers: ["Spinazzola, María Marta", "Savino, Ana Carolina", "Petenatti, Camila"] },
        { code: "222", name: "Comunicación Visual", term: "2do Cuatrimestre", year: "1er Año", careerCode: "58", core: true, prereqCursar: ["200 [R]"], prereqRendir: ["200 [A]"], teachers: ["Spinazzola, María Marta", "Schiavo, Carina"] },
        { code: "200", name: "Introducción a la Teoría de la Comunicación", term: "Anual", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Rusconi, Carlos Alberto", "Demarchi, Paola Vanesa"] },
        { code: "201", name: "Lengua y Comunicación", term: "Anual", year: "1er Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Da Costa, Osvaldo José", "Bosco, Marcela Lis", "Steigerwald, Alejandra"] },
        { code: "266", name: "Taller de Análisis, Int. y Práctica I", term: "Anual", year: "1er Año", careerCode: "58", core: true, prereqCursar: ["203 [R]"], prereqRendir: ["203 [A]"], teachers: ["Milani, María Teresa", "Giusiano, Fabián Luis"] },
        { code: "247", name: "Taller de Prod. y Real. Radiofónica", term: "1er Cuatrimestre", year: "2do Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Da Costa, Osvaldo José", "Giusiano, Fabián Luis", "Callejón, Pablo"] },
        { code: "248", name: "Producción en Sonido y Musicalización", term: "1er Cuatrimestre", year: "2do Año", careerCode: "58", core: true, prereqCursar: ["246 [R]"], prereqRendir: ["246 [A]"], teachers: ["Giusiano, Fabián Luis", "Campi, Victoria"] },
        { code: "249", name: "Taller de Realización I", term: "2do Cuatrimestre", year: "2do Año", careerCode: "58", core: true, prereqCursar: ["202 [R]", "222 [R]"], prereqRendir: ["202 [A]", "222 [A]"], teachers: ["Spinazzola, María Marta", "Campi, Victoria"] },
        { code: "250", name: "Guion y Narrativa", term: "2do Cuatrimestre", year: "2do Año", careerCode: "58", core: true, prereqCursar: ["201 [R]", "205 [R]"], prereqRendir: ["201 [A]", "205 [A]"], teachers: ["Altamirano, Marcos David", "Rosa, Claudio Ariel", "Ceppa, Patricia"] },
        { code: "251", name: "Tecnología Digital", term: "2do Cuatrimestre", year: "2do Año", careerCode: "58", core: true, prereqCursar: ["202 [R]"], prereqRendir: ["202 [A]"], teachers: ["Pascual, Carlos", "Thüer, Sebastian Luis", "Schiavo, Carina"] },
        { code: "252", name: "Análisis del Discurso Audiovisual", term: "1er Cuatrimestre", year: "3er Año", careerCode: "58", core: true, prereqCursar: ["205 [R]", "214 [R]"], prereqRendir: ["205 [A]", "214 [A]"], teachers: ["Asaad, Elías Claudio Roberto", "Grünig, Ana Karen", "Savino, Ana Carolina"] },
        { code: "254", name: "Comunicación Digital Interactiva", term: "1er Cuatrimestre", year: "3er Año", careerCode: "58", core: true, prereqCursar: ["251 [R]"], prereqRendir: ["251 [A]"], teachers: ["Asaad, Elías Claudio Roberto", "Thüer, Sebastian Luis"] },
        { code: "255", name: "Producción Audiovisual", term: "1er Cuatrimestre", year: "3er Año", careerCode: "58", core: true, prereqCursar: ["214 [R]", "250 [R]"], prereqRendir: ["250 [A]"], teachers: ["Rosa, Claudio Ariel", "Altamirano, Marcos David"] },
        { code: "256", name: "Taller de Realización II", term: "1er Cuatrimestre", year: "3er Año", careerCode: "58", core: true, prereqCursar: ["249 [R]"], prereqRendir: ["249 [A]"], teachers: ["Altamirano, Marcos David"] },
        { code: "253", name: "Producción Televisiva", term: "2do Cuatrimestre", year: "3er Año", careerCode: "58", core: true, prereqCursar: ["216 [R]", "250 [R]"], prereqRendir: ["216 [A]", "250 [A]"], teachers: ["Rosa, Claudio Ariel", "Altamirano, Marcos David"] },
        { code: "257", name: "Taller de Radio", term: "1er Cuatrimestre", year: "4to Año", careerCode: "58", core: true, prereqCursar: ["247 [R]"], prereqRendir: ["247 [A]"], teachers: ["Giusiano, Fabián Luis"] },
        { code: "258", name: "Taller de Realización III", term: "2do Cuatrimestre", year: "4to Año", careerCode: "58", core: true, prereqCursar: ["256 [R]"], prereqRendir: ["256 [A]"], teachers: ["Asaad, Elías Claudio Roberto", "Pascual, Carlos", "Petenatti, Camila"] },
        { code: "259", name: "Taller de Prod. Interactiva para Redes", term: "2do Cuatrimestre", year: "4to Año", careerCode: "58", core: true, prereqCursar: ["254 [R]"], prereqRendir: ["254 [A]"], teachers: ["Asaad, Elías Claudio Roberto", "Thüer, Sebastian Luis"] },
        { code: "265", name: "Trabajo Final de Licenciatura (Audiovisual)", term: "1er Cuatrimestre", year: "5to Año", careerCode: "58", core: true, prereqCursar: ["232 [R]", "269 [R]", "6144 [R]"], prereqRendir: ["Plan 1 a 4 completo [A]"], teachers: ["Equipo de Cátedra TF Audiovisual"] },

        // Periodismo (Cód. 57)
        { code: "209", name: "Historia Sociopolítica Contemporánea", term: "1er Cuatrimestre", year: "1er Año", careerCode: "57", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Antúnez, Damián H.", "Hirch, Lucas"] },
        { code: "210", name: "Historia del Periodismo", term: "2do Cuatrimestre", year: "1er Año", careerCode: "57", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Da Costa, Osvaldo José", "Hurtado, Agustín"] },
        { code: "207", name: "Taller de Análisis, Int. y Práctica I (Periodismo)", term: "Anual", year: "1er Año", careerCode: "57", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Hurtado, Agustín", "Evaristi, Franco", "Rusconi, Carlos Alberto", "Demarchi, Paola Vanesa"] },
        { code: "217", name: "Taller de Prod. y Real. Radiofónica (Periodismo)", term: "1er Cuatrimestre", year: "2do Año", careerCode: "57", core: true, prereqCursar: [], prereqRendir: ["210 [A]"], teachers: ["Da Costa, Osvaldo José", "Giusiano, Fabián Luis", "Callejón, Pablo"] },
        { code: "219", name: "Producción Periodística", term: "1er Cuatrimestre", year: "2do Año", careerCode: "57", core: true, prereqCursar: ["210 [R]"], prereqRendir: [], teachers: ["Vaca Narvaja, Hernán", "Fara, Alejandro Bautista"] },
        { code: "220", name: "Taller de Periodismo Informativo", term: "1er Cuatrimestre", year: "2do Año", careerCode: "57", core: true, prereqCursar: ["206 [R]"], prereqRendir: ["206 [A]"], teachers: ["Vaca Narvaja, Hernán", "Fara, Alejandro Bautista"] },
        { code: "221", name: "Taller de Prod. Periodística Prensa y Digital", term: "2do Cuatrimestre", year: "2do Año", careerCode: "57", core: true, prereqCursar: ["206 [R]"], prereqRendir: ["206 [A]"], teachers: ["Hurtado, Agustín", "Audrito, Gloria Denise", "Steigerwald, Alejandra"] },
        { code: "218", name: "Taller de Análisis, Int. y Práctica II (Periodismo)", term: "Anual", year: "2do Año", careerCode: "57", core: true, prereqCursar: ["207 [R]"], prereqRendir: ["207 [A]"], teachers: ["Vaca Narvaja, Hernán"] },
        { code: "223", name: "Análisis del Discurso", term: "1er Cuatrimestre", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["205 [R]", "201 [R]"], prereqRendir: ["205 [A]"], teachers: ["Rusconi, Carlos Alberto", "Hirch, Lucas"] },
        { code: "227", name: "Periodismo de Investigación", term: "1er Cuatrimestre", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["219 [R]"], prereqRendir: ["219 [A]"], teachers: ["Vaca Narvaja, Hernán", "Leiggener, Carlos"] },
        { code: "228", name: "Taller de Prod. Periodística Radiofónica", term: "1er Cuatrimestre", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["217 [R]"], prereqRendir: ["217 [A]"], teachers: ["Da Costa, Osvaldo José", "Evaristi, Franco", "Callejón, Pablo"] },
        { code: "229", name: "Hist. y Crítica del Pensamiento Pol. y Econ.", term: "1er Cuatrimestre", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["209 [R]"], prereqRendir: ["209 [A]"], teachers: ["Antúnez, Damián H.", "Hirch, Lucas"] },
        { code: "230", name: "Periodismo de Análisis y Opinión", term: "2do Cuatrimestre", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["220 [R]"], prereqRendir: ["220 [A]"], teachers: ["Fara, Alejandro Bautista", "Leiggener, Carlos"] },
        { code: "231", name: "Diseño Editorial", term: "2do Cuatrimestre", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["222 [R]"], prereqRendir: ["222 [A]"], teachers: ["Pascual, Carlos", "Molina, Susana Beatriz"] },
        { code: "226", name: "Taller de Análisis, Int. y Práctica III (Periodismo)", term: "Anual", year: "3er Año", careerCode: "57", core: true, prereqCursar: ["218 [R]"], prereqRendir: ["218 [A]"], teachers: ["Bosco, Marcela Lis", "Molina, Susana Beatriz"] },
        { code: "235", name: "Taller de Prod. Periodística Televisiva", term: "1er Cuatrimestre", year: "4to Año", careerCode: "57", core: true, prereqCursar: ["216 [R]"], prereqRendir: ["216 [A]"], teachers: ["Callejón, Pablo", "Audrito, Gloria Denise"] },
        { code: "237", name: "Opinión Pública", term: "1er Cuatrimestre", year: "4to Año", careerCode: "57", core: true, prereqCursar: ["212 [R]"], prereqRendir: ["212 [A]"], teachers: ["Rusconi, Carlos Alberto", "Rojo, Guillermo"] },
        { code: "233", name: "Problemática del Campo Profesional (Periodismo)", term: "2do Cuatrimestre", year: "4to Año", careerCode: "57", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Demarchi, Paola Vanesa"] },
        { code: "236", name: "Taller de Periodismo Multimedia", term: "2do Cuatrimestre", year: "4to Año", careerCode: "57", core: true, prereqCursar: ["221 [R]"], prereqRendir: ["221 [A]"], teachers: ["Hurtado, Agustín", "Audrito, Gloria Denise"] },
        { code: "234", name: "Taller de Análisis, Int. y Práctica IV (Periodismo)", term: "Anual", year: "4to Año", careerCode: "57", core: true, prereqCursar: ["226 [R]", "6139 [R]"], prereqRendir: ["226 [A]", "6139 [A]"], teachers: ["Demarchi, Paola Vanesa", "Rusconi, Carlos Alberto"] },
        { code: "245", name: "Trabajo Final de Licenciatura (Periodismo)", term: "1er Cuatrimestre", year: "5to Año", careerCode: "57", core: true, prereqCursar: ["232 [R]", "234 [R]", "6144 [R]"], prereqRendir: ["Plan 1 a 4 completo [A]"], teachers: ["Equipo de Cátedra TF Periodismo"] },

        // Institucional y Desarrollo (Cód. 59)
        { code: "282", name: "Introducción a la Comunicación Organizacional", term: "1er Cuatrimestre", year: "1er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Balboa, María Marta"] },
        { code: "6143", name: "Teoría del Desarrollo", term: "2do Cuatrimestre", year: "1er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Carniglia, Edgardo Luis", "Pugliese Solivellas, Verónica"] },
        { code: "280", name: "Taller de Análisis, Int. y Práctica I (Institucional)", term: "Anual", year: "1er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: [], teachers: ["Carniglia, Edgardo Luis"] },
        { code: "284", name: "Sociología de las Organizaciones", term: "1er Cuatrimestre", year: "2do Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["204 [A]"], teachers: ["Monteiro, Ramón", "Steigerwald, Alejandra"] },
        { code: "285", name: "Comunicación en las Organizaciones", term: "2do Cuatrimestre", year: "2do Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["282 [A]"], teachers: ["Balboa, María Marta"] },
        { code: "286", name: "Comunicación, Empresa y Sist. Productivo", term: "2do Cuatrimestre", year: "2do Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["282 [A]"], teachers: ["Balboa, María Marta", "Orlando, Julieta", "Ficco Mesas, María Elisa"] },
        { code: "283", name: "Taller de Análisis, Int. y Práctica II (Institucional)", term: "Anual", year: "2do Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["280 [A]"], teachers: ["Monteiro, Ramón", "Steigerwald, Alejandra"] },
        { code: "287", name: "Comunicación Pública", term: "1er Cuatrimestre", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["282 [A]"], teachers: ["Kenbel, Claudia Alejandra"] },
        { code: "290", name: "Planeamiento de la Comunicación", term: "1er Cuatrimestre", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["215 [A]", "6143 [A]"], teachers: ["Yañez, Paulina Celia", "Pugliese Solivellas, Verónica"] },
        { code: "289", name: "Análisis Institucional", term: "2do Cuatrimestre", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["282 [A]"], teachers: ["Quiroga, César Rafael"] },
        { code: "291", name: "Comunicación Comunitaria", term: "2do Cuatrimestre", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["212 [A]", "282 [A]"], teachers: ["Galimberti, Silvina Analía", "Quiroga, César Rafael"] },
        { code: "292", name: "Métodos y Herr. del Trabajo en Com. Inst.", term: "2do Cuatrimestre", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["282 [A]"], teachers: ["Yañez, Paulina Celia"] },
        { code: "293", name: "Comunicación y Desarrollo Social", term: "2do Cuatrimestre", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["6143 [A]"], teachers: ["Antúnez, Damián H."] },
        { code: "288", name: "Taller de Análisis, Int. y Práctica III (Institucional)", term: "Anual", year: "3er Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["283 [A]"], teachers: ["Yañez, Paulina Celia", "Balboa, María Marta"] },
        { code: "297", name: "Comunicación Política", term: "1er Cuatrimestre", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["225 [A]"], teachers: ["Monteiro, Ramón"] },
        { code: "6153", name: "Comunicación y Marketing", term: "1er Cuatrimestre", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["212 [A]", "6139 [A]"], teachers: ["Yañez, Paulina Celia"] },
        { code: "294", name: "Problemática del Campo Profesional (Institucional)", term: "2do Cuatrimestre", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["215 [A]"], teachers: ["Yañez, Paulina Celia"] },
        { code: "296", name: "Producción Com. para la Intervención", term: "2do Cuatrimestre", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["292 [A]"], teachers: ["Pascual, Carlos"] },
        { code: "298", name: "Comunicación en el Tercer Sector", term: "2do Cuatrimestre", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["282 [A]"], teachers: ["Quiroga, César Rafael"] },
        { code: "299", name: "Organizaciones y Gestión de Redes", term: "2do Cuatrimestre", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["292 [A]"], teachers: ["Asaad, Elías Claudio Roberto"] },
        { code: "295", name: "Taller de Análisis, Int. y Práctica IV (Institucional)", term: "Anual", year: "4to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["288 [A]", "6144 [A]"], teachers: ["Yañez, Paulina Celia", "Galimberti, Silvina Analía"] },
        { code: "300", name: "Trabajo Final de Licenciatura (Institucional)", term: "1er Cuatrimestre", year: "5to Año", careerCode: "59", core: true, prereqCursar: [], prereqRendir: ["Plan 1 a 4 completo [A]"], teachers: ["Equipo de Cátedra TF Institucional"] },

        // Materia Común Quinto Año (Todas las carreras)
        { code: "281", name: "Inglés", term: "1er Cuatrimestre", year: "5to Año", careerCode: "58", core: true, prereqCursar: [], prereqRendir: [], teachers: ["González, Virginia"] }
    ]
};

// 4. CALENDAR DATA (Calendario Académico de Grado 2026 - Res. C.D. N° 569/2025)
const calendar = {
    resolution: "Resolución C.D. N° 569/2025 - Facultad de Ciencias Humanas UNRC",
    academicYear: "Ciclo Lectivo 2026",
    events: [
        { period: "01/12/2025 al 06/02/2026", title: "Pre-Inscripción on-line", description: "Aspirantes a carreras de la Facultad de Ciencias Humanas (extensible de forma excepcional hasta 20/02/2026 según Res CS 433/25)." },
        { period: "01/12/2025 al 20/02/2026", title: "Inscripción on-line", description: "Inscripción definitiva de aspirantes a carreras de la Facultad (extensible excepcionalmente hasta 27/02/2026)." },
        { period: "04/02/2026 al 31/03/2026", title: "Censo y Reinscripción", description: "Período obligatorio de censo y reinscripción para estudiantes efectivos." },
        { period: "09/02/2026 al 06/03/2026", title: "Actividades de Ingreso", description: "Actividades de ingreso a las carreras de la Facultad de Ciencias Humanas." },

        // Exámenes Febrero-Marzo
        { period: "09/02 al 19/02/2026", title: "Inscripciones Exámenes 1° Llamado Feb-Mar", description: "Inscripciones on-line para el primer llamado del turno de exámenes febrero-marzo." },
        { period: "18/02 al 24/02/2026", title: "Primer Llamado Exámenes Generales Feb-Mar", description: "Desarrollo del primer llamado de exámenes generales de febrero-marzo." },
        { period: "25/02 al 03/03/2026", title: "Inscripciones Exámenes 2° Llamado Feb-Mar", description: "Inscripciones on-line para el segundo llamado del turno de exámenes febrero-marzo." },
        { period: "02/03 al 06/03/2026", title: "Segundo Llamado Exámenes Generales Feb-Mar", description: "Desarrollo del segundo llamado de exámenes generales de febrero-marzo." },
        { period: "09/03 al 17/03/2026", title: "Inscripciones Exámenes 3° Llamado Feb-Mar", description: "Inscripciones on-line para el tercer llamado del turno de exámenes febrero-marzo." },
        { period: "16/03 al 20/03/2026", title: "Tercer Llamado Exámenes Generales Feb-Mar", description: "Desarrollo del tercer llamado de exámenes generales de febrero-marzo." },

        // Primer Cuatrimestre
        { period: "23 de Marzo de 2026", title: "Inicio del Primer Cuatrimestre", description: "Comienzo oficial del dictado de clases del primer cuatrimestre para todas las carreras." },
        { period: "23/03 al 10/04/2026", title: "Inscripción a Materias 1° Cuatrimestre y Anuales", description: "Inscripción on-line para cursar asignaturas anuales, del primer cuatrimestre, semestrales y bimestrales de estudiantes efectivos." },
        { period: "Hasta el 15/05/2026", title: "Límite entrega Secundario Completo", description: "Plazo final para la entrega de constancia de estudios secundarios completos (sin adeudar materias)." },

        // Turno Mayo
        { period: "11/05 al 17/05/2026", title: "Inscripciones Exámenes Turno Mayo", description: "Inscripciones on-line para el turno especial de exámenes de mayo." },
        { period: "18/05 al 22/05/2026", title: "Turno Mayo Exámenes Generales", description: "Desarrollo de las mesas de exámenes generales del turno de mayo." },

        // Fin 1° Cuatrimestre y Receso
        { period: "26 de Junio de 2026", title: "Finalización del Primer Cuatrimestre", description: "Carga en SIAL y entrega digital de condiciones finales de cursado de asignaturas del primer cuatrimestre." },
        { period: "06/07 al 17/07/2026", title: "Receso de Invierno", description: "Vacaciones de invierno sin actividades académicas lectivas." },

        // Exámenes Julio-Agosto
        { period: "22/06 al 30/06/2026", title: "Inscripciones Exámenes 1° Llamado Jul-Ago", description: "Inscripciones on-line para el primer llamado del turno julio-agosto." },
        { period: "29/06 al 03/07/2026", title: "Primer Llamado Exámenes Generales Jul-Ago", description: "Primer llamado de exámenes del turno julio-agosto." },
        { period: "22/07 al 28/07/2026", title: "Inscripciones Exámenes 2° Llamado Jul-Ago", description: "Inscripciones on-line para el segundo llamado del turno julio-agosto." },
        { period: "27/07 al 31/07/2026", title: "Segundo Llamado Exámenes Generales Jul-Ago", description: "Segundo llamado de exámenes del turno julio-agosto." },
        { period: "29/07 al 04/08/2026", title: "Inscripciones Exámenes 3° Llamado Jul-Ago", description: "Inscripciones on-line para el tercer llamado del turno julio-agosto." },
        { period: "03/08 al 07/08/2026", title: "Tercer Llamado Exámenes Generales Jul-Ago", description: "Tercer llamado de exámenes del turno julio-agosto." },

        // Segundo Cuatrimestre
        { period: "10 de Agosto de 2026", title: "Inicio del Segundo Cuatrimestre", description: "Comienzo oficial del dictado de clases del segundo cuatrimestre 2026." },
        { period: "10/08 al 28/08/2026", title: "Inscripción a Materias 2° Cuatrimestre", description: "Inscripción on-line para materias del segundo cuatrimestre." },
        { period: "20/11/2026", title: "Finalización del Segundo Cuatrimestre", description: "Cierre de clases del segundo cuatrimestre 2026." }
    ]
};

// 5. REGULATIONS DATA (Régimen de Estudiantes UNRC - Res. C.S. N° 120/2017)
const regulations = {
    resolution: "Resolución Consejo Superior N° 120/2017 - UNRC",
    title: "Régimen de Estudiantes y de Enseñanza de Pregrado y Grado de la UNRC",
    categories: [
        { name: "Estudiante Aspirante", description: "Quien ha realizado la preinscripción pero aún no ha completado los requisitos formales de ingreso." },
        { name: "Estudiante Ingresante", description: "Aquel que cumplimenta la inscripción definitiva en el primer año de la carrera." },
        { name: "Estudiante Efectivo", description: "Estudiante que cumplimenta el censo anual y la reinscripción en el año académico correspondiente." }
    ],
    courseConditions: [
        {
            condition: "Estudiante Regular",
            requirements: [
                "Asistencia mínima del 80% a las actividades clases teórico-prácticas y prácticas programadas.",
                "Aprobación del 100% de las instancias evaluativas parciales (o sus correspondientes recuperatorios) con una nota mínima de 5 (cinco) puntos sobre 10."
            ],
            validity: "La condición de regularidad en una asignatura tiene una vigencia de 3 (tres) años académicos contados a partir del turno de examen inmediato posterior a la finalización del cursado."
        },
        {
            condition: "Estudiante Promocional (Promoción Directa)",
            requirements: [
                "Asistencia mínima del 80% a clases teórico-prácticas.",
                "Aprobación del 100% de las evaluaciones parciales de primera instancia (sin ir a recuperatorio) con una nota no inferior a 7 (siete) puntos.",
                "Aprobación de un trabajo final o integrador con calificación igual o superior a 7 (siete)."
            ],
            validity: "Acredita y aprueba directamente la asignatura sin necesidad de rendir examen final."
        },
        {
            condition: "Estudiante Libre",
            requirements: [
                "Aquel estudiante que habiéndose inscripto para cursar no alcanzó la condición de regular ni de promocional, o quien decide rendir en condición de libre sin haber cursado la asignatura.",
                "Debe rendir un examen final más exhaustivo que consta de dos partes: una prueba práctica previa eliminatoria y un examen teórico-práctico posterior."
            ],
            validity: "Debe estar inscripto como estudiante efectivo en el ciclo lectivo."
        }
    ],
    examsAndEvaluation: {
        gradingScale: "Escala de calificaciones de 0 a 10 puntos. Aprobado con nota mínima de 5 (cinco) para regularidad/final estándar y 7 (siete) para promoción.",
        examTurnTypes: "Turnos Generales de Examen (Febrero-Marzo, Julio-Agosto, Diciembre) y Turnos Especiales de Examen (Mayo y Septiembre/Octubre para estudiantes que adeuden pocas materias).",
        rights: [
            "Conocer el programa analítico y el régimen de cursado de la asignatura al inicio del período lectivo.",
            "Revisar las evaluaciones corregidas y recibir la devolución fundamentada del docente.",
            "Acceder a instancias de recuperatorio para todas las evaluaciones parciales.",
            "Justificación de inasistencias por razones de salud, maternidad, enfermedad de familiar o representación institucional."
        ]
    }
};

fs.writeFileSync(path.join(dataDir, 'teachers.json'), JSON.stringify(teachers, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'schedules.json'), JSON.stringify(schedules, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'curricula.json'), JSON.stringify(curricula, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'calendar.json'), JSON.stringify(calendar, null, 2), 'utf8');
fs.writeFileSync(path.join(dataDir, 'regulations.json'), JSON.stringify(regulations, null, 2), 'utf8');

console.log('Successfully generated all 5 JSON files in data/ directory!');
