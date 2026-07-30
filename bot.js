/**
 * CUBOT - Asistente Conversacional Oficial
 * Departamento de Ciencias de la Comunicación - UNRC
 */

class CubotEngine {
    constructor() {
        this.data = {
            teachers: [],
            schedules: [],
            curricula: null,
            calendar: null,
            regulations: null
        };
        this.loaded = false;
        
        // Conversational Memory / Context State
        this.context = {
            lastSubject: null,   // Objeto de la última materia consultada
            lastTeacher: null,   // Objeto del último docente consultado
            lastCareer: null,    // Objeto o código de la última carrera consultada
            lastQueryType: null  // 'teacher_email', 'schedule', 'prerequisites', etc.
        };
    }

    async init() {
        try {
            const [tRes, sRes, cRes, calRes, rRes] = await Promise.all([
                fetch('./data/teachers.json'),
                fetch('./data/schedules.json'),
                fetch('./data/curricula.json'),
                fetch('./data/calendar.json'),
                fetch('./data/regulations.json')
            ]);

            this.data.teachers = await tRes.json();
            this.data.schedules = await sRes.json();
            this.data.curricula = await cRes.json();
            this.data.calendar = await calRes.json();
            this.data.regulations = await rRes.json();
            
            this.loaded = true;
            console.log('CUBOT: Base de conocimiento cargada correctamente desde archivos JSON.');
        } catch (err) {
            console.error('Error al cargar la base de conocimiento de CUBOT:', err);
        }
    }

    // Normaliza texto quitando tildes y pasando a minúsculas
    normalize(str) {
        if (!str) return '';
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    // Procesa la consulta del usuario
    processQuery(rawQuery) {
        if (!this.loaded) {
            return {
                text: "El sistema aún se está inicializando. Por favor aguardá un instante e intentalo de nuevo.",
                source: null
            };
        }

        const q = this.normalize(rawQuery);
        
        // 1. Detectar intenciones específicas
        const isEmailReq = /\b(correo|mail|email|e-mail|contacto|escribir|comunicarme)\b/.test(q);
        const isScheduleReq = /\b(horario|horarios|hora|dias|dia|cursada|aula)\b|cuando se cursa|cuando cursa/.test(q);
        const isTeacherWhoReq = /\b(quien dicta|quien ensena|quien da|profesor|profesora|docente|profe|quienes dictan|quienes dan|catedra)\b/.test(q);
        const isPrereqReq = /\b(correlativa|correlativas|requisitos|rendir|regularizar|cursar)\b/.test(q);
        const isCareerSubjectsReq = /\b(materias|plan de estudio|plan de estudios|asignaturas|pensum|carrera)\b|que materias tiene/.test(q);
        const isCalendarReq = /\b(calendario|fecha|fechas|inicio|inscripcion|inscripciones|censo|receso|vacaciones|cuatrimestre|examen|examenes|turno|llamado)\b|cuando empieza/.test(q);
        const isRegsReq = /\b(regimen|asistencia|asistir|regular|regularidad|promocion|promocional|libre|parcial|parciales|recuperatorio|derechos|derecho|deberes)\b/.test(q);

        // 2. Intentar buscar entidades mencionadas en la consulta actual
        let matchedTeacher = this.findTeacher(q);
        let matchedSubject = this.findSubject(q);
        let matchedCareer = this.findCareer(q);

        // 3. Resolución de memoria / contexto conversacional para preguntas de seguimiento
        const isFollowUp = /\b(su correo|su mail|su email|su horario|sus correlativas|quien la dicta|cuando se cursa|quien es|su contacto)\b/.test(q) ||
                           (q.split(' ').length <= 4 && !matchedTeacher && !matchedSubject && !matchedCareer);

        if (isFollowUp) {
            if (!matchedTeacher && this.context.lastTeacher) {
                matchedTeacher = this.context.lastTeacher;
            }
            if (!matchedSubject && this.context.lastSubject) {
                matchedSubject = this.context.lastSubject;
            }
            if (!matchedCareer && this.context.lastCareer) {
                matchedCareer = this.context.lastCareer;
            }
        }

        // --- CONSULTA A: CORREO / CONTACTO DOCENTE ---
        if (isEmailReq && matchedTeacher) {
            this.context.lastTeacher = matchedTeacher;
            this.context.lastQueryType = 'teacher_email';
            return this.responseTeacherEmail(matchedTeacher);
        }

        // --- CONSULTA B: QUIÉN DICTA UNA MATERIA ---
        if ((isTeacherWhoReq || isEmailReq) && matchedSubject) {
            this.context.lastSubject = matchedSubject;
            if (matchedSubject.teachers && matchedSubject.teachers.length > 0) {
                const firstT = this.findTeacher(this.normalize(matchedSubject.teachers[0]));
                if (firstT) this.context.lastTeacher = firstT;
            }
            this.context.lastQueryType = 'subject_teachers';
            return this.responseSubjectTeachers(matchedSubject);
        }

        // --- CONSULTA C: HORARIO DE UNA MATERIA ---
        if (isScheduleReq && (matchedSubject || this.context.lastSubject)) {
            const subj = matchedSubject || this.context.lastSubject;
            if (subj) {
                this.context.lastSubject = subj;
                return this.responseSubjectSchedule(subj);
            }
        }

        // --- CONSULTA D: DOCENTE ESPECÍFICO (INFORMACIÓN COMPLETA) ---
        if (matchedTeacher && !matchedSubject && (isTeacherWhoReq || isEmailReq || isFollowUp)) {
            this.context.lastTeacher = matchedTeacher;
            return this.responseTeacherInfo(matchedTeacher);
        }

        // --- CONSULTA E: CORRELATIVAS Y PLAN DE MATERIA ---
        if (isPrereqReq && matchedSubject) {
            this.context.lastSubject = matchedSubject;
            return this.responseSubjectPrereqs(matchedSubject);
        }

        // --- CONSULTA F: MATERIAS DE UNA CARRERA / PLAN DE ESTUDIOS ---
        if (isCareerSubjectsReq && matchedCareer) {
            this.context.lastCareer = matchedCareer;
            return this.responseCareerSubjects(matchedCareer, q);
        }

        // --- CONSULTA G: CALENDARIO ACADÉMICO ---
        if (isCalendarReq) {
            const calResp = this.responseCalendar(q);
            if (calResp) return calResp;
        }

        // --- CONSULTA H: RÉGIMEN DE ALUMNOS / ASISTENCIA / REGULARIDAD ---
        if (isRegsReq) {
            const regResp = this.responseRegulations(q);
            if (regResp) return regResp;
        }

        // --- BÚSQUEDA GENERAL POR MATERIA SI SE MENCIONA SU NOMBRE EXPLÍCITAMENTE ---
        if (matchedSubject && (q.includes(this.normalize(matchedSubject.name)) || q.includes(matchedSubject.code))) {
            this.context.lastSubject = matchedSubject;
            return this.responseSubjectGeneral(matchedSubject);
        }

        // Fallback estricto si no hay coincidencias válidas en los documentos
        return {
            text: "No encontré esa información en la documentación oficial disponible del Departamento de Ciencias de la Comunicación.",
            source: null
        };
    }

    // Busca docente por nombre o apellido
    findTeacher(q) {
        return this.data.teachers.find(t => {
            const nameNorm = this.normalize(t.name);
            const parts = nameNorm.split(',').map(p => p.trim());
            const lastName = parts[0] || '';
            const firstName = parts[1] || '';
            
            // Buscar por apellido o nombre exacto con límites de palabra
            if (lastName.length >= 4 && new RegExp(`\\b${lastName}\\b`, 'i').test(q)) return true;
            if (firstName.length >= 4 && new RegExp(`\\b${firstName}\\b`, 'i').test(q)) return true;
            return q.includes(nameNorm);
        });
    }

    // Busca materia en planes de estudio u horarios
    findSubject(q) {
        const allSubjects = this.data.curricula.subjects;

        // Prioridad 1: Fotografía II vs Fotografía I
        if (q.includes("fotografia ii") || q.includes("fotografia 2")) {
            return allSubjects.find(s => s.code === "208");
        }
        if (q.includes("fotografia i") || q.includes("fotografia 1")) {
            return allSubjects.find(s => s.code === "203");
        }

        // Mapeo explicito de palabras clave
        const keywordsMap = [
            { key: "lenguaje y realizacion sonora", code: "246" },
            { key: "lenguaje sonoro", code: "246" },
            { key: "taller de radio", code: "257" },
            { key: "lenguajes y discursividad", code: "205" },
            { key: "generos y redaccion", code: "206" },
            { key: "redaccion periodistica", code: "206" },
            { key: "comunicacion visual", code: "222" },
            { key: "teoria de la comunicacion", code: "200" },
            { key: "lengua y comunicacion", code: "201" },
            { key: "tecnologia digital", code: "251" },
            { key: "periodismo de investigacion", code: "227" },
            { key: "periodismo multimedia", code: "236" },
            { key: "guion y narrativa", code: "250" },
            { key: "diseno editorial", code: "231" },
            { key: "ingles", code: "281" },
            { key: "etica", code: "6138" },
            { key: "opinion publica", code: "237" }
        ];

        for (const item of keywordsMap) {
            if (q.includes(item.key)) {
                return allSubjects.find(s => s.code === item.code);
            }
        }

        // Búsqueda por nombre completo
        let match = allSubjects.find(s => {
            const sName = this.normalize(s.name);
            return sName.length > 5 && q.includes(sName);
        });

        return match || null;
    }

    // Busca carrera por nombre o código
    findCareer(q) {
        if (/\b(audiovisual|realizacion audiovisual|diseno audiovisual|58)\b/.test(q)) {
            return this.data.curricula.careers.find(c => c.code === "58");
        }
        if (/\b(periodismo|periodista|57)\b/.test(q)) {
            return this.data.curricula.careers.find(c => c.code === "57");
        }
        if (/\b(institucional|comunicacion institucional|desarrollo|59)\b/.test(q)) {
            return this.data.curricula.careers.find(c => c.code === "59");
        }
        return null;
    }

    // --- FORMATEADORES DE RESPUESTA ---

    responseTeacherEmail(teacher) {
        return {
            text: `📧 El correo electrónico institucional de **${teacher.name}** es:\n\n` +
                  `✉️ **${teacher.email}**\n\n` +
                  `* **Cargo/Rol:** ${teacher.role}\n` +
                  `* **Asignaturas:** ${teacher.subjects.join(' | ')}`,
            source: "Directorio Docente y Planes de Estudio"
        };
    }

    responseTeacherInfo(teacher) {
        return {
            text: `👩‍🏫 **Información de ${teacher.name}**\n\n` +
                  `* ✉️ **Correo electrónico:** \`${teacher.email}\`\n` +
                  `* 📋 **DNI:** ${teacher.dni}\n` +
                  `* 🎓 **Función:** ${teacher.role}\n` +
                  `* 📚 **Asignaturas a cargo/participación:**\n` +
                  teacher.subjects.map(s => `  - ${s}`).join('\n'),
            source: "Directorio Docente Consolidado"
        };
    }

    responseSubjectTeachers(subject) {
        const teachersStr = subject.teachers ? subject.teachers.join(', ') : 'No especificado';
        
        let emailsList = [];
        if (subject.teachers) {
            subject.teachers.forEach(tName => {
                const foundT = this.findTeacher(this.normalize(tName));
                if (foundT) {
                    emailsList.push(`- **${foundT.name}**: \`${foundT.email}\``);
                }
            });
        }

        let respText = `📚 **${subject.name}** (Cód. ${subject.code})\n\n` +
                       `👩‍🏫 **Equipo Docente:** ${teachersStr}\n`;
        
        if (emailsList.length > 0) {
            respText += `\n📧 **Correos de contacto:**\n` + emailsList.join('\n');
        }

        return {
            text: respText,
            source: "Oferta Académica y Directorio Docente"
        };
    }

    responseSubjectSchedule(subject) {
        const sched = this.data.schedules.filter(s => s.code.includes(subject.code) || this.normalize(s.subject).includes(this.normalize(subject.name)));
        
        if (sched.length === 0) {
            return {
                text: `🕒 La materia **${subject.name}** (Cód. ${subject.code}) pertenece al plan de estudios, pero no figura con horarios de dictado programados para el 2° Cuatrimestre 2026.`,
                source: "Horarios 2° Cuatrimestre 2026"
            };
        }

        let text = `🕒 **Horarios de Cursada - 2° Cuatrimestre 2026**\n\n` +
                   `📚 **${subject.name}** (Cód. ${subject.code})\n\n`;

        sched.forEach(item => {
            text += `* **Carrera/Orientación:** ${item.career} (${item.year})\n`;
            item.days.forEach(d => {
                text += `  - 🗓️ **${d.day}:** ${d.times.join(', ')}\n`;
            });
            text += `\n`;
        });

        return {
            text: text.trim(),
            source: "Horarios_Segundo_Cuatrimestre_2026.pdf"
        };
    }

    responseSubjectPrereqs(subject) {
        const cursar = subject.prereqCursar && subject.prereqCursar.length > 0 ? subject.prereqCursar.join(', ') : 'Ninguna (sin correlativas previas)';
        const rendir = subject.prereqRendir && subject.prereqRendir.length > 0 ? subject.prereqRendir.join(', ') : 'Ninguna (sin correlativas previas)';

        return {
            text: `📄 **Correlatividades para ${subject.name}** (Cód. ${subject.code})\n\n` +
                  `* 🎓 **Año / Período:** ${subject.year} - ${subject.term}\n` +
                  `* 📝 **Para CURSAR requiere tener [R]egularizada(s):** ${cursar}\n` +
                  `* 📑 **Para RENDIR requiere tener [A]probada(s):** ${rendir}\n\n` +
                  `*(Nota: [R] indica regularizada con 80% de asistencia y parciales aprobados; [A] indica aprobada por examen final o promoción).*`,
            source: "Planes de Estudio 2021 (Res. C.D. N° 569/2025)"
        };
    }

    responseCareerSubjects(career, query) {
        const subjects = this.data.curricula.subjects.filter(s => s.careerCode === career.code);
        
        let yearFilter = null;
        if (/primer año|1er año|1° año|1er/.test(query)) yearFilter = "1er Año";
        else if (/segundo año|2do año|2° año|2do/.test(query)) yearFilter = "2do Año";
        else if (/tercer año|3er año|3° año|3er/.test(query)) yearFilter = "3er Año";
        else if (/cuarto año|4to año|4° año|4to/.test(query)) yearFilter = "4to Año";
        else if (/quinto año|5to año|5° año|5to/.test(query)) yearFilter = "5to Año";

        let filtered = subjects;
        if (yearFilter) {
            filtered = subjects.filter(s => s.year === yearFilter);
        }

        let text = `🎓 **${career.name}** (${career.plan})\n`;
        if (yearFilter) text += `📌 **Asignaturas de ${yearFilter}:**\n\n`;
        else text += `📌 **Plan de Estudios Completo:**\n\n`;

        filtered.forEach(s => {
            text += `* \`${s.code}\` **${s.name}** (${s.term}) | Docentes: ${s.teachers.join(', ')}\n`;
        });

        return {
            text: text,
            source: "Oferta Académica de Grado UNRC"
        };
    }

    responseCalendar(query) {
        const events = this.data.calendar.events;
        const q = this.normalize(query);

        let matches = events;

        if (/primer cuatrimestre|1er cuatrimestre|inicio de clases/.test(q)) {
            matches = events.filter(e => /Primer Cuatrimestre|Inicio|Inscripción para cursar/.test(e.title));
        } else if (/segundo cuatrimestre|2do cuatrimestre/.test(q)) {
            matches = events.filter(e => /Segundo Cuatrimestre/.test(e.title));
        } else if (/receso|vacaciones|invierno/.test(q)) {
            matches = events.filter(e => /Receso/.test(e.title));
        } else if (/examen|examenes|finales|mesas|llamado/.test(q)) {
            matches = events.filter(e => /Exámenes|Llamado|Turno/.test(e.title));
        } else if (/inscripcion|pre-inscripcion|censo|reinscripcion/.test(q)) {
            matches = events.filter(e => /Inscripción|Pre-Inscripción|Censo/.test(e.title));
        }

        if (matches.length === 0) return null;

        let text = `📅 **Calendario de Actividades Académicas de Grado 2026**\n` +
                   `*(Res. C.D. N° 569/2025 - Facultad de Ciencias Humanas)*\n\n`;

        matches.forEach(e => {
            text += `* 🗓️ **${e.period}**: **${e.title}**\n  _${e.description}_\n\n`;
        });

        return {
            text: text.trim(),
            source: "Calendario de Actividades Académicas de Grado 2026.pdf"
        };
    }

    responseRegulations(query) {
        const q = this.normalize(query);
        const reg = this.data.regulations;

        let text = `📄 **Régimen de Estudiantes y de Enseñanza UNRC**\n` +
                   `*(Res. C.S. N° 120/2017)*\n\n`;

        if (/asistencia|regular|regularidad|80%/.test(q)) {
            const condReg = reg.courseConditions.find(c => c.condition.includes("Regular"));
            text += `📌 **Condición de Estudiante Regular:**\n\n`;
            condReg.requirements.forEach(r => text += `* ${r}\n`);
            text += `\n⏱️ **Vigencia:** ${condReg.validity}`;
            return { text, source: "regimen_de_alumnos-unrc (1).pdf" };
        }

        if (/promocion|promocional|directa/.test(q)) {
            const condProm = reg.courseConditions.find(c => c.condition.includes("Promocional"));
            text += `📌 **Condición de Promoción Directa:**\n\n`;
            condProm.requirements.forEach(r => text += `* ${r}\n`);
            return { text, source: "regimen_de_alumnos-unrc (1).pdf" };
        }

        if (/libre/.test(q)) {
            const condLibre = reg.courseConditions.find(c => c.condition.includes("Libre"));
            text += `📌 **Estudiante en Condición de Libre:**\n\n`;
            condLibre.requirements.forEach(r => text += `* ${r}\n`);
            return { text, source: "regimen_de_alumnos-unrc (1).pdf" };
        }

        text += `📌 **Condiciones de Cursado y Evaluación:**\n\n` +
                `* **Estudiante Regular:** Requiere 80% de asistencia a clases teórico-prácticas y aprobar el 100% de parciales/recuperatorios con nota mínima de 5.\n` +
                `* **Promoción Directa:** 80% de asistencia, parciales aprobados en 1° instancia con nota mínima de 7 y trabajo integrador >= 7.\n` +
                `* **Examen Final Libre:** Examen de dos partes (práctica eliminatoria y prueba teórica).\n` +
                `* **Escala de Calificaciones:** 0 a 10 puntos.`;

        return { text, source: "Régimen de Estudiantes UNRC (Res. C.S. N° 120/2017)" };
    }

    responseSubjectGeneral(subject) {
        const teachersStr = subject.teachers ? subject.teachers.join(', ') : 'No especificado';
        return {
            text: `📚 **${subject.name}** (Cód. ${subject.code})\n\n` +
                  `* 🎓 **Período:** ${subject.year} - ${subject.term}\n` +
                  `* 👩‍🏫 **Docentes a cargo:** ${teachersStr}\n` +
                  `* 📝 **Correlativa para cursar [R]:** ${subject.prereqCursar && subject.prereqCursar.length > 0 ? subject.prereqCursar.join(', ') : 'Ninguna'}\n` +
                  `* 📑 **Correlativa para rendir [A]:** ${subject.prereqRendir && subject.prereqRendir.length > 0 ? subject.prereqRendir.join(', ') : 'Ninguna'}\n\n` +
                  `_¿Te gustaría consultar el correo del docente o sus horarios de cursada?_`,
            source: "Oferta Académica y Planes de Estudio UNRC"
        };
    }
}

// Exportar instancia global
window.cubotEngine = new CubotEngine();
