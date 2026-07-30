// ========================================
// ELEMENTOS PRINCIPALES
// ========================================

const botonComenzar = document.getElementById("botonComenzar");
const inputNombre = document.getElementById("nombreJugador");

const botonesRespuesta = document.querySelectorAll(".alternativa");

let preguntaActual = 0;
let puntos = 0;
let preguntasJuego = [];
const CANTIDAD_PREGUNTAS = 15;


// ========================================
// BANCO DE PREGUNTAS
// ========================================

const preguntas = [

    // ===== MUNDIAL 2026 =====

    {
        pregunta: "¿Qué selección ganó el Mundial 2026?",
        opciones: ["Argentina", "España", "Francia", "Inglaterra"],
        correcta: 1
    },
    {
        pregunta: "¿Contra qué selección disputó España la final del Mundial 2026?",
        opciones: ["Francia", "Brasil", "Argentina", "Inglaterra"],
        correcta: 2
    },
    {
        pregunta: "¿Cuál fue el resultado de la final del Mundial 2026?",
        opciones: ["España 1-0 Argentina", "España 2-0 Argentina", "España 2-1 Francia", "Argentina 1-0 España"],
        correcta: 0
    },
    {
        pregunta: "¿Quién marcó el gol que le dio el título mundial a España?",
        opciones: ["Lamine Yamal", "Rodri", "Ferran Torres", "Mikel Oyarzabal"],
        correcta: 2
    },
    {
        pregunta: "¿En qué minuto marcó Ferran Torres el gol de la final?",
        opciones: ["90", "98", "106", "118"],
        correcta: 2
    },
    {
        pregunta: "¿Qué selección terminó tercera en el Mundial 2026?",
        opciones: ["Francia", "Inglaterra", "Portugal", "Alemania"],
        correcta: 1
    },
    {
        pregunta: "¿A qué selección venció Inglaterra para quedarse con el tercer lugar?",
        opciones: ["Argentina", "España", "Francia", "Portugal"],
        correcta: 2
    },
    {
        pregunta: "¿Cuál fue el resultado del partido por el tercer lugar?",
        opciones: ["Inglaterra 3-2 Francia", "Inglaterra 4-2 Francia", "Inglaterra 6-4 Francia", "Francia 5-4 Inglaterra"],
        correcta: 2
    },
    {
        pregunta: "¿Qué jugador de Inglaterra marcó tres goles contra Francia en el partido por el tercer lugar?",
        opciones: ["Harry Kane", "Bukayo Saka", "Jude Bellingham", "Kylian Mbappé"],
        correcta: 1
    },

    // ===== PREMIOS Y ESTADÍSTICAS =====

    {
        pregunta: "¿Quién fue el máximo goleador del Mundial 2026?",
        opciones: ["Erling Haaland", "Harry Kane", "Kylian Mbappé", "Lionel Messi"],
        correcta: 2
    },
    {
        pregunta: "¿Cuántos goles marcó Kylian Mbappé en el Mundial 2026?",
        opciones: ["7", "8", "9", "10"],
        correcta: 3
    },
    {
        pregunta: "¿Quién ganó el Balón de Oro como mejor jugador del Mundial 2026?",
        opciones: ["Lionel Messi", "Rodri", "Kylian Mbappé", "Lamine Yamal"],
        correcta: 1
    },
    {
        pregunta: "¿Quién ganó el Guante de Oro del Mundial 2026?",
        opciones: ["Emiliano Martínez", "Unai Simón", "Diogo Costa", "Jordan Pickford"],
        correcta: 1
    },
    {
        pregunta: "¿En cuántos partidos del Mundial 2026 el arquero de España, Unai Simón, no recibió ningún gol?",
        opciones: ["4", "5", "6", "7"],
        correcta: 3
    },
    {
        pregunta: "¿Quién ganó el premio al Mejor Jugador Joven del Mundial 2026?",
        opciones: ["Lamine Yamal", "Pau Cubarsí", "Jude Bellingham", "Désiré Doué"],
        correcta: 1
    },
   {
    pregunta: "¿Cuántos goles recibió España durante todo el Mundial 2026?",
    opciones: ["1", "2", "3", "4"],
    correcta: 0
},
    {
        pregunta: "¿Qué arquero realizó más atajadas en el Mundial 2026?",
        opciones: ["Emiliano Martínez", "Orlando Gill", "Diogo Costa", "Unai Simón"],
        correcta: 1
    },
    {
        pregunta: "¿Cuántas atajadas realizó Orlando Gill en el Mundial 2026?",
        opciones: ["20", "24", "28", "32"],
        correcta: 2
    },

    // ===== ÁLBUM Y SELECCIONES =====

    {
        pregunta: "En el álbum, ¿a qué selección corresponde la abreviatura CIV?",
        opciones: ["Curazao", "Costa de Marfil", "Cabo Verde", "Colombia"],
        correcta: 1
    },
    {
        pregunta: "¿Qué abreviatura corresponde a Ecuador en el álbum?",
        opciones: ["ECD", "ECU", "EQU", "ECR"],
        correcta: 1
    },
    {
        pregunta: "En el álbum, ¿qué selección corresponde a GER?",
        opciones: ["Ghana", "Georgia", "Alemania", "Granada"],
        correcta: 2
    },
    {
        pregunta: "¿Qué selección corresponde a la abreviatura NED?",
        opciones: ["Nueva Zelanda", "Países Bajos", "Noruega", "Suecia"],
        correcta: 1
    },
    {
        pregunta: "¿Qué selección corresponde a la abreviatura POR?",
        opciones: ["Polonia", "Portugal", "Paraguay", "Panamá"],
        correcta: 1
    },
    {
        pregunta: "¿Qué selección corresponde a la abreviatura ARG?",
        opciones: ["Argelia", "Argentina", "Austria", "Australia"],
        correcta: 1
    },
    {
        pregunta: "¿Qué selección corresponde a la abreviatura CPV?",
        opciones: ["Cabo Verde", "Costa de Marfil", "Curazao", "Colombia"],
        correcta: 0
    },
    {
        pregunta: "¿Qué jugador aparece como GER 15 en el álbum?",
        opciones: ["Joshua Kimmich", "Jamal Musiala", "Florian Wirtz", "Kai Havertz"],
        correcta: 1
    },
    {
        pregunta: "¿Qué jugador aparece como ECU 20 en el álbum?",
        opciones: ["Moisés Caicedo", "Alan Minda", "Enner Valencia", "Gonzalo Plata"],
        correcta: 2
    },
    {
        pregunta: "Según el álbum, ¿en qué página comienza Brasil?",
        opciones: ["20", "22", "24", "26"],
        correcta: 2
    },

    // ===== GRUPOS =====

    {
        pregunta: "¿En qué grupo estuvo Argentina?",
        opciones: ["Grupo H", "Grupo I", "Grupo J", "Grupo K"],
        correcta: 2
    },
    {
        pregunta: "¿En qué grupo estuvo Portugal?",
        opciones: ["Grupo I", "Grupo J", "Grupo K", "Grupo L"],
        correcta: 2
    },
    {
        pregunta: "¿En qué grupo estuvo España?",
        opciones: ["Grupo F", "Grupo G", "Grupo H", "Grupo I"],
        correcta: 2
    },
    {
        pregunta: "¿Cuál de estas selecciones compartió el Grupo H con España?",
        opciones: ["Uruguay", "Colombia", "Francia", "Argentina"],
        correcta: 0
    },
    {
        pregunta: "¿Cuál de estas selecciones compartió grupo con Portugal?",
        opciones: ["Colombia", "Brasil", "España", "Uruguay"],
        correcta: 0
    },
    {
        pregunta: "¿Cuál de estas selecciones estuvo en el Grupo L?",
        opciones: ["Alemania", "Inglaterra", "Francia", "Portugal"],
        correcta: 1
    },
    {
        pregunta: "¿Qué selecciones formaron el Grupo F?",
        opciones: [
            "Países Bajos, Japón, Suecia y Túnez",
            "Bélgica, Japón, Suecia y Túnez",
            "Países Bajos, Corea del Sur, Suecia y Túnez",
            "Países Bajos, Japón, Suiza y Egipto"
        ],
        correcta: 0
    },

    // ===== JUGADORES =====

    {
        pregunta: "¿A qué selección perteneció Erling Haaland en el Mundial 2026?",
        opciones: ["Suecia", "Noruega", "Dinamarca", "Países Bajos"],
        correcta: 1
    },
    {
        pregunta: "¿A qué selección perteneció Achraf Hakimi?",
        opciones: ["Egipto", "Argelia", "Marruecos", "Túnez"],
        correcta: 2
    },
    {
        pregunta: "¿A qué selección perteneció Luis Díaz?",
        opciones: ["Ecuador", "Colombia", "Uruguay", "Paraguay"],
        correcta: 1
    },
    {
        pregunta: "¿A qué selección perteneció Son Heung-min?",
        opciones: ["Japón", "Corea del Sur", "Australia", "China"],
        correcta: 1
    },
    {
        pregunta: "¿A qué selección perteneció Federico Valverde?",
        opciones: ["Argentina", "Paraguay", "Uruguay", "Colombia"],
        correcta: 2
    },

    // ===== CLUBES DURANTE EL MUNDIAL =====

    {
        pregunta: "¿En qué club jugaba Erling Haaland durante el Mundial 2026?",
        opciones: ["Arsenal", "Manchester City", "Liverpool", "Bayern de Múnich"],
        correcta: 1
    },
    {
        pregunta: "¿En qué club jugaba Luis Díaz durante el Mundial 2026?",
        opciones: ["Liverpool", "Real Madrid", "Bayern de Múnich", "Barcelona"],
        correcta: 2
    },
    {
        pregunta: "¿En qué club jugaba Jamal Musiala durante el Mundial 2026?",
        opciones: ["Arsenal", "Bayern de Múnich", "Borussia Dortmund", "Manchester City"],
        correcta: 1
    },
    {
        pregunta: "¿En qué club jugaba Achraf Hakimi durante el Mundial 2026?",
        opciones: ["Paris Saint-Germain", "Real Madrid", "Manchester City", "Inter de Milán"],
        correcta: 0
    },
    {
        pregunta: "¿En qué club jugaba Bukayo Saka durante el Mundial 2026?",
        opciones: ["Chelsea", "Liverpool", "Arsenal", "Manchester United"],
        correcta: 2
    },
   {
    pregunta: "¿Qué selección fue la única que logró marcarle un gol a España en todo el Mundial 2026?",
    opciones: ["Argentina", "Francia", "Bélgica", "Alemania"],
    correcta: 2
},

    // ===== DEBUTANTES =====

    {
        pregunta: "¿Cuál de estas selecciones disputó su primer Mundial en 2026?",
        opciones: ["Paraguay", "Uzbekistán", "Ecuador", "Noruega"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de estas selecciones debutó en una Copa del Mundo en 2026?",
        opciones: ["Cabo Verde", "Senegal", "Ghana", "Túnez"],
        correcta: 0
    },
    {
        pregunta: "¿Cuántas selecciones debutaron en una Copa del Mundo en 2026?",
        opciones: ["2", "3", "4", "5"],
        correcta: 2
    },
    {
        pregunta: "¿Cuáles fueron las cuatro selecciones debutantes del Mundial 2026?",
        opciones: [
            "Cabo Verde, Curazao, Jordania y Uzbekistán",
            "Cabo Verde, Haití, Irak y Uzbekistán",
            "Curazao, Panamá, Jordania y Catar",
            "Haití, Cabo Verde, Irak y Jordania"
        ],
        correcta: 0
    },

    // ===== MASCOTAS =====

    {
        pregunta: "¿Cuántas mascotas oficiales tuvo el Mundial 2026?",
        opciones: ["1", "2", "3", "4"],
        correcta: 2
    },
    {
        pregunta: "¿Cómo se llamó la mascota que representó a México?",
        opciones: ["Maple", "Zayu", "Clutch", "Pico"],
        correcta: 1
    },
    {
        pregunta: "¿Qué animal era Zayu, la mascota de México?",
        opciones: ["Águila", "Jaguar", "Lobo", "Puma"],
        correcta: 1
    },
    {
        pregunta: "¿Qué animal era Maple, la mascota de Canadá?",
        opciones: ["Oso", "Castor", "Alce", "Lobo"],
        correcta: 2
    },
    {
        pregunta: "¿Qué país representaba Clutch?",
        opciones: ["Canadá", "México", "Estados Unidos", "España"],
        correcta: 2
    },
    {
        pregunta: "¿Qué animal era Clutch?",
        opciones: ["Águila", "Halcón", "Cóndor", "Búho"],
        correcta: 0
    },

    // ===== DATOS CURIOSOS Y TORNEO =====

    {
        pregunta: "¿Cuál fue la primera selección eliminada del Mundial 2026?",
        opciones: ["Haití", "Túnez", "Panamá", "Cabo Verde"],
        correcta: 0
    },
    {
        pregunta: "¿Cuál fue el nombre del balón oficial del Mundial 2026?",
        opciones: ["Al Rihla", "Brazuca", "TRIONDA", "Telstar"],
        correcta: 2
    },
    {
        pregunta: "¿Cuántas selecciones participaron en el Mundial 2026?",
        opciones: ["32", "40", "48", "64"],
        correcta: 2
    },
    {
        pregunta: "¿Qué tres países organizaron el Mundial 2026?",
        opciones: [
            "Estados Unidos, México y Canadá",
            "México, Brasil y Estados Unidos",
            "Canadá, Argentina y México",
            "Estados Unidos, España y Canadá"
        ],
        correcta: 0
    },
    {
        pregunta: "¿Cuántos grupos tuvo el Mundial 2026?",
        opciones: ["8", "10", "12", "16"],
        correcta: 2
    },
    {
        pregunta: "¿Cuántos partidos tuvo el Mundial 2026?",
        opciones: ["64", "80", "96", "104"],
        correcta: 3
    },
    {
        pregunta: "¿Cuál es el país que ha sido sede de la Copa del Mundo en más ocasiones?",
        opciones: ["Estados Unidos", "México", "Brasil", "Alemania"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de estos jugadores recibió una tarjeta roja durante el Mundial 2026?",
        opciones: ["Miguel Almirón", "Cristiano Ronaldo", "Erling Haaland", "Son Heung-min"],
        correcta: 0
    },
    {
        pregunta: "¿Cuál de estos jugadores fue expulsado durante el Mundial 2026?",
        opciones: ["Enzo Fernández", "Lionel Messi", "Rodri", "Harry Kane"],
        correcta: 0
    },

    // ===== PREGUNTAS DE PÁGINAS DEL ÁLBUM =====

{
    pregunta: "Según el álbum, ¿en qué página comienza México?",
    opciones: ["8", "10", "12", "14"],
    correcta: 0
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Canadá?",
    opciones: ["14", "16", "18", "20"],
    correcta: 1
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Brasil?",
    opciones: ["20", "22", "24", "26"],
    correcta: 2
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Estados Unidos?",
    opciones: ["26", "28", "30", "32"],
    correcta: 3
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Alemania?",
    opciones: ["40", "36", "38", "42"],
    correcta: 0
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Japón?",
    opciones: ["48", "50", "52", "54"],
    correcta: 1
},
{
    pregunta: "Según el álbum, ¿en qué página comienza España?",
    opciones: ["62", "64", "66", "68"],
    correcta: 2
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Uruguay?",
    opciones: ["66", "68", "70", "72"],
    correcta: 3
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Francia?",
    opciones: ["74", "70", "72", "76"],
    correcta: 0
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Noruega?",
    opciones: ["78", "80", "82", "84"],
    correcta: 1
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Argentina?",
    opciones: ["78", "80", "82", "84"],
    correcta: 2
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Portugal?",
    opciones: ["84", "86", "88", "90"],
    correcta: 3
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Colombia?",
    opciones: ["96", "92", "94", "98"],
    correcta: 0
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Inglaterra?",
    opciones: ["96", "98", "100", "102"],
    correcta: 1
},
{
    pregunta: "Según el álbum, ¿en qué página comienza Croacia?",
    opciones: ["96", "98", "100", "102"],
    correcta: 2
}
];

// ========================================
// BOTÓN COMENZAR
// ========================================

botonComenzar.addEventListener("click", function () {

    const nombreJugador = inputNombre.value.trim();

    if (nombreJugador === "") {
        alert("⚠️ Escribe tu nombre para comenzar");
        return;
    }

    preguntaActual = 0;
    puntos = 0;

    // Copiamos y mezclamos las preguntas
    preguntasJuego = [...preguntas]
        .sort(() => Math.random() - 0.5)
        .slice(0, CANTIDAD_PREGUNTAS);

    document.getElementById("pantallaInicio").classList.add("oculto");

    document.getElementById("pantallaJuego").classList.remove("oculto");

    document.getElementById("jugadorActual").textContent =
        "👤 " + nombreJugador;

    document.getElementById("puntaje").textContent =
        "⭐ Puntos: 0";

    mostrarPregunta();
});


// ========================================
// MOSTRAR PREGUNTA
// ========================================

function mostrarPregunta() {

    const pregunta = preguntasJuego[preguntaActual];

    document.getElementById("numeroPregunta").textContent =
        "Pregunta " + (preguntaActual + 1) + " de " + preguntasJuego.length;

    document.getElementById("pregunta").textContent =
        pregunta.pregunta;

    botonesRespuesta.forEach(function (boton, indice) {

        boton.textContent = pregunta.opciones[indice];

        boton.disabled = false;

        boton.classList.remove("correcta");
        boton.classList.remove("incorrecta");
    });
}


// ========================================
// RESPONDER
// ========================================

botonesRespuesta.forEach(function (boton, indice) {

    boton.addEventListener("click", function () {

        const pregunta = preguntasJuego[preguntaActual];

        // Bloquear todas las respuestas
        botonesRespuesta.forEach(function (btn) {
            btn.disabled = true;
        });

        // RESPUESTA CORRECTA
        if (indice === pregunta.correcta) {

            boton.classList.add("correcta");

            puntos += 100;

            document.getElementById("puntaje").textContent =
                "⭐ Puntos: " + puntos;

        }

        // RESPUESTA INCORRECTA
        else {

            boton.classList.add("incorrecta");

            botonesRespuesta[pregunta.correcta]
                .classList.add("correcta");
        }


        // Esperamos 1,5 segundos
        setTimeout(function () {

            // ¿Todavía quedan preguntas?
            if (preguntaActual < preguntasJuego.length - 1) {

                preguntaActual++;

                mostrarPregunta();

            } else {

    // Ocultar pantalla del juego
    document.getElementById("pantallaJuego").classList.add("oculto");

    // Mostrar pantalla final
    document.getElementById("pantallaFinal").classList.remove("oculto");

    // Nombre del jugador
    const nombreJugador = inputNombre.value.trim();

    document.getElementById("nombreFinal").textContent =
        "👤 " + nombreJugador;

    // Puntaje final
    document.getElementById("puntajeFinal").textContent =
        "⭐ " + puntos + " puntos";

    // Cantidad de respuestas correctas
    const respuestasCorrectas = puntos / 100;

    document.getElementById("resultadoFinal").textContent =
        "✅ " + respuestasCorrectas + " de " +
        preguntasJuego.length + " respuestas correctas";

    // Mensaje según resultado
    let mensaje = "";

    if (respuestasCorrectas === 10) {
        mensaje = "🏆 ¡PERFECTO! ¡Eres un experto del Mundial 2026!";
    } else if (respuestasCorrectas >= 8) {
        mensaje = "🔥 ¡Excelente! ¡Sabes muchísimo del Mundial!";
    } else if (respuestasCorrectas >= 5) {
        mensaje = "⚽ ¡Muy bien! ¡Buen conocimiento mundialero!";
    } else {
        mensaje = "💪 ¡Buen intento! ¡A jugar otra vez!";
    }

    document.getElementById("mensajeFinal").textContent = mensaje;

}

        }, 1500);
    });
});
    const botonReiniciar = document.getElementById("botonReiniciar");

    botonReiniciar.addEventListener("click", function () {

    // Ocultar pantalla final
    document.getElementById("pantallaFinal").classList.add("oculto");

    // Mostrar pantalla inicial
    document.getElementById("pantallaInicio").classList.remove("oculto");

    // Limpiar nombre
    inputNombre.value = "";

    // Reiniciar variables
    preguntaActual = 0;
    puntos = 0;

    // Reiniciar marcador
    document.getElementById("puntaje").textContent =
        "⭐ Puntos: 0";
});
