const cielo = document.querySelector("#cielo");
const boton = document.querySelector("#btnComenzar");
const titulo = document.querySelector("h1");
const frase = document.querySelector("p");


for (let i = 0; i < 115; i++) {
  const estrella = document.createElement("span");
  const grande = i % 14 === 0;
  const x = Math.random() * 100;
  let y = Math.random() * 100;

  if (x > 8 && x < 92 && y > 31 && y < 70) y = y < 50 ? y - 23 : y + 23;
  estrella.className = grande ? "estrella grande" : "estrella";
  estrella.style.left = x + "%";
  estrella.style.top = y + "%";
  estrella.style.width = estrella.style.height = (grande ? 3 : 0.6 + Math.random() * 1.5) + "px";
  estrella.style.animationDelay = -Math.random() * 12 + "s";
  estrella.style.animationDuration = 3 + Math.random() * 6 + "s";
  cielo.append(estrella);
}

function aleatorio(min, max) {
    return Math.random() * (max - min) + min;
}

function crearEstrellaFugaz() {


    if (document.hidden ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }


    const estrella = document.createElement("div");

    estrella.classList.add("fugaz");


    const colores = [
        "#FFFFFF",
        "#C7E5FF",
        "#8DC8F2",
        "#A38BD9"
    ];


    const color = colores[
        Math.floor(Math.random() * colores.length)
    ];


    const izquierda = Math.random() < 0.5;


    const longitud = aleatorio(60, 140);
    const enOrbita = document.body.classList.contains("viaje");
    const duracion = enOrbita ? aleatorio(2.5, 3.4) : aleatorio(0.8, 1.6);
    const inclinacion = aleatorio(20, 40);
    const distancia = aleatorio(40, 70);


    estrella.style.top = aleatorio(5, 30) + "%";

    estrella.style.left = izquierda
        ? aleatorio(65, 95) + "%"
        : aleatorio(5, 35) + "%";


    const angulo = izquierda
        ? -inclinacion
        : 180 + inclinacion;


    estrella.style.width = longitud + "px";

    estrella.style.setProperty(
        "--color", color
    );

    estrella.style.setProperty(
        "--duracion", duracion + "s"
    );

    estrella.style.setProperty(
        "--angulo", angulo + "deg"
    );

    estrella.style.setProperty(
        "--distancia", -distancia + "vw"
    );


    (enOrbita ? universo : cielo).appendChild(estrella);


    estrella.addEventListener("animationend", () => {
        estrella.remove();
    });


    setTimeout(() => estrella.remove(), duracion * 1000 + 300);
}


function programarEstrellaFugaz() {

    const espera = aleatorio(5000, 15000);

    setTimeout(() => {

        crearEstrellaFugaz();

        programarEstrellaFugaz();

    }, espera);
}



const coloresPolvo = [
    "#FFFFFF",
    "#C7E5FF",
    "#A38BD9",
    "#8DC8F2"
];

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function crearParticula(x, y, rastro = false) {

    if (movimientoReducido.matches || !final.hidden) return;

    const particula = document.createElement("div");

    particula.classList.add("particula");


    const color = coloresPolvo[
        Math.floor(Math.random() * coloresPolvo.length)
    ];


    const destello = Math.random() < 0.25;

    if (destello) {
        particula.classList.add("destello");
    }


    const tamano = destello
        ? aleatorio(6, 11)
        : aleatorio(2, 4);


    const angulo = Math.random() * Math.PI * 2;


    const distancia = rastro
        ? aleatorio(5, 18)
        : aleatorio(20, 55);


    const dx = Math.cos(angulo) * distancia;
    const dy = Math.sin(angulo) * distancia;


    const duracion = rastro
        ? aleatorio(0.4, 0.7)
        : aleatorio(0.7, 1.2);


    particula.style.left = x + "px";
    particula.style.top = y + "px";

    particula.style.width = tamano + "px";
    particula.style.height = tamano + "px";


    particula.style.setProperty("--color", color);
    particula.style.setProperty("--x", dx + "px");
    particula.style.setProperty("--y", dy + "px");
    particula.style.setProperty("--duracion", duracion + "s");


    document.body.appendChild(particula);


    particula.addEventListener("animationend", () => {
        particula.remove();
    });

    setTimeout(() => particula.remove(), 1500);
}



document.addEventListener("pointerdown", (evento) => {

    if (!evento.isPrimary || evento.button !== 0) return;

    const cantidad = Math.floor(aleatorio(6, 11));

    for (let i = 0; i < cantidad; i++) {

        crearParticula(
            evento.clientX,
            evento.clientY
        );

    }
});



let ultimoRastro = 0;



document.addEventListener("pointermove", (evento) => {

    if (!evento.isPrimary) return;

    const ahora = performance.now();

    if (ahora - ultimoRastro < 55) return;

    ultimoRastro = ahora;

    crearParticula(
        evento.clientX,
        evento.clientY,
        true
    );

});





const capas = [
    {
        elementos: document.querySelectorAll(".nebulosa"),
        profundidad: 4
    },
    {
        elementos: document.querySelectorAll(
            ".estrella:not(.grande)"
        ),
        profundidad: 7
    },
    {
        elementos: document.querySelectorAll(".grande"),
        profundidad: 12
    },
    {
        elementos: document.querySelectorAll(".luna"),
        profundidad: 16
    }
];

let sensorActivo = false;
let framePendiente = false;

let posicionX = 0;
let posicionY = 0;

function moverUniverso(x, y) {

    if (movimientoReducido.matches || document.body.classList.contains("viaje")) return;

    posicionX = Math.max(-1, Math.min(1, x));
    posicionY = Math.max(-1, Math.min(1, y));

    if (framePendiente) return;

    framePendiente = true;

    requestAnimationFrame(() => {

        capas.forEach(capa => {

            const dx = (posicionX * capa.profundidad).toFixed(2);
            const dy = (posicionY * capa.profundidad).toFixed(2);

            capa.elementos.forEach(elemento => {

                elemento.style.setProperty(
                    "--px", dx + "px"
                );

                elemento.style.setProperty(
                    "--py", dy + "px"
                );

            });

        });

        framePendiente = false;

    });
}



document.addEventListener("pointermove", (evento) => {

    if (sensorActivo || !evento.isPrimary) return;

    cielo.classList.remove("regresando");

    const x = (evento.clientX / window.innerWidth) * 2 - 1;

    const y = (evento.clientY / window.innerHeight) * 2 - 1;

    moverUniverso(x, y);

});



function regresarAlCentro() {

    if (sensorActivo) return;

    cielo.classList.add("regresando");

    moverUniverso(0, 0);
}



document.addEventListener("pointerup", (evento) => {

    if (evento.pointerType === "touch") {
        regresarAlCentro();
    }

});

document.addEventListener("pointercancel", regresarAlCentro);





let betaInicial = null;
let gammaInicial = null;

function detectarInclinacion(evento) {

    if (evento.beta === null ||
        evento.gamma === null) return;

    if (betaInicial === null) {
        betaInicial = evento.beta;
        gammaInicial = evento.gamma;
    }

    sensorActivo = true;

    const x = (evento.gamma - gammaInicial) / 25;
    const y = (evento.beta - betaInicial) / 25;

    moverUniverso(x, y);
}

async function activarSensor() {

    if (!window.isSecureContext) return;

    if (!window.DeviceOrientationEvent) return;

    if (movimientoReducido.matches) return;

    try {

        if (typeof DeviceOrientationEvent.requestPermission
            === "function") {

            const permiso =
                await DeviceOrientationEvent.requestPermission();

            if (permiso !== "granted") return;
        }

        window.addEventListener(
            "deviceorientation",
            detectarInclinacion
        );

    } catch (error) {

        console.log("Sensor no disponible:", error);

    }
}





function iniciarIntroduccion() {


    if (movimientoReducido.matches) {
        programarEstrellaFugaz();
        return;
    }


    document.body.classList.add("intro");


    boton.disabled = true;


    setTimeout(() => {

        crearEstrellaFugaz();

    }, 3500);


    setTimeout(() => {

        document.body.classList.remove("intro");

        boton.disabled = false;

        boton.classList.add("iluminado");


        programarEstrellaFugaz();

    }, 5000);
}



iniciarIntroduccion();


const universo = document.querySelector("#universo");
const sistema = document.querySelector("#sistema");
const firmamento = document.querySelector("#firmamento");
const bienvenida = document.querySelector("#bienvenida");
const destino = document.querySelector("#destino");
const volver = document.querySelector("#volver");

for (let i = 0; i < 270; i++) {
    const punto = document.createElement("i");
    punto.style.left = aleatorio(0,100) + "%";
    punto.style.top = aleatorio(0,100) + "%";
    punto.style.width = punto.style.height = aleatorio(.6,2.1) + "px";
    punto.style.opacity = aleatorio(.18,.9);
    firmamento.append(punto);
}


const mundos = [
    [13, 5, 3.45, .043, "#d68f86"],
    [21, 6.3, .55, .031, "#6ebedd"],
    [29, 7.2, 4.9, .021, "#ae88de"],
    [37, 9.3, 2.63, .016, "#dca683"],
    [46, 8.6, 5.93, .011, "#80b6e0"]
].map(([radio,tamano,angulo,velocidad,color],i) => {
    const orbita = document.createElement("div");
    orbita.className = "orbita";
    orbita.style.width = 2 * radio + "%";
    const planeta = document.createElement("button");
    planeta.className = i === 3 ? "planeta anillos" : "planeta";
    planeta.style.width = tamano + "%";
    planeta.style.setProperty("--tono",color);
    sistema.append(orbita,planeta);
    return {radio,angulo,velocidad,planeta};
});

let viajando = false;
let tiempoOrbital = 0;
let anterior = 0;
let fotograma;
function dibujarOrbitas(ahora) {
    if (anterior) tiempoOrbital += Math.min(ahora - anterior, 100) / 1000;
    anterior = ahora;
    for (const mundo of mundos) {
        const a = mundo.angulo + tiempoOrbital * mundo.velocidad;
        const x = Math.cos(a);
        const y = Math.sin(a);
        mundo.planeta.style.left = 50 + mundo.radio * x + "%";
        mundo.planeta.style.top = 50 + mundo.radio * y / 2.05 + "%";
        mundo.planeta.style.setProperty("--luz", (50-38*x)+"% "+(50-38*y)+"%");
    }
    if (!movimientoReducido.matches) fotograma = requestAnimationFrame(dibujarOrbitas);
}


function viajar(ida) {
    if (actual !== null || viajando || boton.disabled || document.body.classList.contains("viaje") === ida) return;
    if (ida) { corazon.hidden = true; document.body.classList.remove("recuerdo"); }
    universo.inert = true;
    viajando = true;
    const origen = ida ? bienvenida : destino;
    const llegada = ida ? destino : bienvenida;
    document.activeElement?.blur();
    origen.inert = true;
    origen.setAttribute("aria-hidden","true");
    document.body.classList.remove("en-orbita");
    document.body.classList.toggle("viaje", ida);
    if (ida) {
        anterior = 0;
        dibujarOrbitas(performance.now());
    }
    const espera = movimientoReducido.matches ? 0 : (ida ? 4600 : 2650);
    setTimeout(() => {
        if (ida) {
            document.body.classList.add("en-orbita");
            universo.inert = false;
            crearEstrellaFugaz();
        } else {
            cancelAnimationFrame(fotograma);
        }
        llegada.inert = false;
        llegada.removeAttribute("aria-hidden");
        viajando = false;
        (ida ? volver : boton).focus({preventScroll:true});
    }, espera);
}
boton.addEventListener("click", () => viajar(true));
volver.addEventListener("click", () => viajar(false));


const mensajes = [
  ["Aquello que me cautivó", [
    "Desde el primer momento hubo algo en ti que despertó mi curiosidad. Tu energía, la manera tan particular que tienes de decir las cosas, tu forma de ser y, por supuesto, aquel rostro que ante mis ojos resulta tan hermoso.",
    "Me resulta fascinante pensar que, mientras admiraba lo que tenía frente a mí, todavía desconocía lo bonito que sería comenzar a descubrir todo aquello que llevas dentro."
  ], "#ff927e", "#70203e"],
  ["Volver a sentir", [
    "Estar contigo me ha permitido experimentar sensaciones que hacía mucho tiempo no sentía. Esa combinación tan peculiar de nervios y calidez que convierte cada momento a tu lado en algo tan alegre y bonito.",
    "Desde lo más profundo de mi ser han comenzado a surgir nuevamente esas ganas de amar, de entregarme y de compartir una parte de mi vida con alguien.",
    "Y no tienes idea de lo mucho que me hace sentir vivo volver a sentir todo esto."
  ], "#83ddff", "#125481"],
  ["Tus ojitos", [
    "Hay algo en tu mirada que me desarma por completo. En tus ojos encuentro una ternura que me hace sentir querido de una manera muy especial.",
    "Y aunque a veces me gane la pena y termine apartando la mirada, disfruto demasiado perderme en la tuya.",
    "Tus ojitos tan hermosos, la dulzura con la que me haces cariños y esa manera tan tuya de demostrarme afecto son pequeños detalles que, sin que quizás te des cuenta, me llenan de vida."
  ], "#deb3ff", "#57328a"],
  ["La chispa", [
    "Bastó con conocer un poquito de quién eres realmente para que algo dentro de mí comenzara a encenderse.",
    "Una pequeña chispa que, casi sin darme cuenta, se convirtió en todo este cariño que hoy siento por ti.",
    "Resulta curioso cómo, en tan poquito tiempo, has conseguido despertar en mí tanta felicidad y tantas ganas de compartir contigo algo tan valioso como lo es mi tiempo."
  ], "#ffdaad", "#8b4939"],
  ["Lo que me ilusiona", [
    "Me hace mucha ilusión imaginar un futuro en el que podamos ser nosotros mismos, acompañados de las personas que queremos, construyendo algo bonito y disfrutando de aquello que conocemos como vida.",
    "Y aunque desconozco lo que el tiempo tenga preparado para nosotros, hay algo que deseo de corazón.",
    "Que, si algún día aquella pequeña llama que hoy comienza a encenderse pierde un poquito de su intensidad, ambos tengamos la voluntad de cuidarla, alimentarla y recordar lo bonito que fue verla nacer."
  ], "#a8c8ff", "#243e90"],
  ["Para ti", [
    "Ahora conoces algunos de los pequeños mundos que has despertado dentro de mí.",
    "Sin embargo, todavía hay algo que quiero decirte…",
    "Algo que he guardado en el centro de este pequeño universo que construí para ti."
  ], "#ffdfa3", "#984326"]
];
const sol = document.querySelector("#sol");
const camara = document.querySelector("#camara");
const lectura = document.querySelector("#lectura");
const regresar = document.querySelector("#regresar");
const pista = document.querySelector("#pista");
const visitados = new Set();
let actual = null;

mundos.forEach(({planeta}, i) => {
    planeta.setAttribute("aria-label", mensajes[i][0]);
    planeta.addEventListener("click", () => explorar(i));
});
sol.addEventListener("click", () => explorar(5));


sistema.addEventListener("click", evento => {
    if (evento.target !== sistema) return;
    let indice = -1, distancia = 26;
    [...mundos.map(m => m.planeta), sol].forEach((objeto,i) => {
        if (objeto.disabled) return;
        const r = objeto.getBoundingClientRect();
        const d = Math.hypot(evento.clientX-r.left-r.width/2, evento.clientY-r.top-r.height/2);
        if (d < distancia) { distancia = d; indice = i; }
    });
    if (indice >= 0) explorar(indice);
});

function explorar(i) {
    if (viajando || actual !== null || universo.inert || (i === 5 && sol.disabled)) return;
    actual = i;
    viajando = true;
    cancelAnimationFrame(fotograma);
    const objeto = i === 5 ? sol : mundos[i].planeta;
    const r = objeto.getBoundingClientRect();
    camara.style.transformOrigin = (r.left+r.width/2)+"px "+(r.top+r.height/2)+"px";
    const [titulo, , luz, sombra] = mensajes[i];
    document.querySelector("#asunto").textContent = titulo;
    mostrarParrafo(0);
    document.body.style.setProperty("--aurora",luz);
    document.body.style.setProperty("--sombra",sombra);
    document.body.classList.toggle("saturno",i===3);
    document.body.classList.toggle("solar",i===5);
    universo.inert = destino.inert = true;
    document.body.classList.add("leyendo");
    setTimeout(() => {
        lectura.inert = false;
        lectura.removeAttribute("aria-hidden");
        regresar.focus({preventScroll:true});
        lectura.scrollTop = 0;
        viajando = false;
    }, movimientoReducido.matches ? 0 : 2200);
}

function salirDelMundo() {
    if (viajando || actual === null) return;
    viajando = true;
    const objeto = actual === 5 ? sol : mundos[actual].planeta;
    if (actual < 5 && pagina === mensajes[actual][1].length - 1) {
        visitados.add(actual);
        objeto.classList.add("visitado");
        if (visitados.size === 5) {
            sol.disabled = false;
            pista.textContent = "El Sol guarda algo para ti";
        } else {
            pista.textContent = "Elige otro planeta";
        }
    }
    lectura.inert = true;
    lectura.setAttribute("aria-hidden","true");
    document.body.classList.remove("leyendo");
    setTimeout(() => {
        universo.inert = destino.inert = false;
        anterior = 0;
        dibujarOrbitas(performance.now());
        objeto.focus({preventScroll:true});
        actual = null;
        viajando = false;
    }, movimientoReducido.matches ? 0 : 1750);
}
const atras = document.querySelector("#anterior");
const texto = document.querySelector("#dedicatoria");
let pagina = 0;

function mostrarParrafo(numero) {
    const parrafos = mensajes[actual][1];
    pagina = numero;
    texto.textContent = parrafos[numero];
    atras.hidden = numero === 0;
    regresar.textContent = numero === parrafos.length - 1 ? (actual === 5 ? "Ver mi carta　✧" : "Volver a las estrellas") : "Seguir leyendo　✧";
    lectura.scrollTop = 0;
    if (!movimientoReducido.matches && texto.animate) {
        texto.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],
                      {duration:480,easing:"ease-out"});
    }
}
atras.addEventListener("click", () => {
    if (viajando || actual === null || !pagina) return;
    mostrarParrafo(pagina - 1);
    if (pagina === 0) regresar.focus({preventScroll:true});
});
regresar.addEventListener("click", () => {
    if (viajando || actual === null) return;
    if (pagina < mensajes[actual][1].length - 1) mostrarParrafo(pagina + 1);
    else if (actual === 5) presentarSobre();
    else salirDelMundo();
});
document.addEventListener("keydown",e => {
    if (e.key === "Escape") final.hidden ? salirDelMundo() : cerrarCarta();
});


const final = document.querySelector("#final");
const carta = document.querySelector("#carta");
const sobre = document.querySelector("#sobre");
let apertura;
const fragmentos = [...document.querySelectorAll("#versos p")];
const firma = document.querySelector("#versos footer");
const cabecera = document.querySelector("#versos h2");
const retroceder = document.querySelector("#retroceder");
const continuar = document.querySelector("#continuar");
const finCarta = document.querySelector("#fin");
let paginaCarta = 0;


function leer(n) {
    if (n < 0 || n >= fragmentos.length) return;
    paginaCarta = n;
    const ultimo = n === fragmentos.length - 1;
    fragmentos.forEach((p,i) => p.hidden = i !== n);
    retroceder.hidden = n === 0;
    cabecera.hidden = n !== 0;
    firma.hidden = finCarta.hidden = !ultimo;
    continuar.hidden = ultimo;
    carta.scrollTop = 0;
    const especial = fragmentos[n].classList.contains("especial");
    final.classList.toggle("intimo", especial || ultimo);
    if (!movimientoReducido.matches && fragmentos[n].animate) {
        fragmentos[n].animate([
          {opacity:0,transform:"translateY(9px)",filter:"blur(4px)"},
          {opacity:1,transform:"translateY(0)",filter:"blur(0)"}
        ],{duration:especial ? 1150 : 660,easing:"ease-out"});
    }
    if (ultimo || !n) (ultimo ? finCarta : continuar).focus({preventScroll:true});
}
retroceder.addEventListener("click",()=>leer(paginaCarta-1));
continuar.addEventListener("click",()=>leer(paginaCarta+1));

function lucesDeLaNoche(id,cantidad) {
    const capa = document.querySelector(id);
    for (let i=0;i<cantidad;i++) {
        const luz = document.createElement("i");
        luz.style.left = aleatorio(0,100)+"%";
        luz.style.top = aleatorio(0,100)+"%";
        luz.style.opacity = aleatorio(.25,.95);
        luz.style.width = luz.style.height = aleatorio(.7,2.2)+"px";
        luz.style.animationDelay = -Math.random()*6+"s";
        capa.append(luz);
    }
}
lucesDeLaNoche("#luceros",165);
lucesDeLaNoche("#valle",145);
function presentarSobre() {
    lectura.inert = true;
    final.classList.remove("noche");
    final.classList.remove("intimo");
    final.hidden = false;
    sobre.hidden = false;
    sobre.disabled = false;
    sobre.classList.remove("abierto");
    carta.hidden = true;
    sobre.focus({preventScroll:true});
}
sobre.addEventListener("click", () => {
    if (sobre.disabled) return;
    sobre.disabled = true;
    sobre.classList.add("abierto");
    final.classList.add("noche");
    apertura = setTimeout(() => {
        sobre.hidden = true;
        carta.hidden = false;
        leer(0);
    }, movimientoReducido.matches ? 0 : 2150);
});
function cerrarCarta() {
    clearTimeout(apertura);
    final.hidden = true;
    salirDelMundo();
}
document.querySelector("#cerrar").addEventListener("click",cerrarCarta);


const corazon = document.querySelector("#corazon");
function formarCorazon() {
    if (corazon.children.length > 1) return;
    for (let i = 0; i < 164; i++) {
        const t = 2 * Math.PI * i / 164;
        const x = 16 * Math.sin(t) ** 3;
        const y = 13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
        const punto = document.createElement("i");
        const brillo = i % 13 === 4;
        punto.className = brillo ? "joya" : "mota";
        punto.style.left = (50 + 2.86*x + aleatorio(-.65,.65))+"%";
        punto.style.top = (42 - 3.19*y + aleatorio(-.75,.75))+"%";
        punto.style.setProperty("--tam", (brillo ? 12 : aleatorio(1.5,3.4))+"px");
        punto.style.setProperty("--pausa",(.4+Math.min(i,164-i)*.018)+"s");
        punto.style.setProperty("--pulso",aleatorio(1.6,3.4)+"s");
        corazon.append(punto);
    }
}

function volverConCorazon() {
    if (viajando || final.hidden) return;
    viajando = true;
    clearTimeout(apertura);
    cancelAnimationFrame(fotograma);
    actual = null;
    formarCorazon();
    corazon.hidden = false;
    document.body.classList.add("recuerdo");
    for (const clase of ["leyendo","en-orbita","viaje","solar","saturno"])
        document.body.classList.remove(clase);
    lectura.inert = destino.inert = universo.inert = true;
    destino.setAttribute("aria-hidden","true");
    lectura.setAttribute("aria-hidden","true");
    boton.textContent = "Explorar de nuevo　✧";
    final.inert = true;
    final.classList.add("despedida");
    setTimeout(() => {
        final.hidden = true;
        final.classList.remove("despedida");
        final.inert = false;
        bienvenida.inert = false;
        bienvenida.removeAttribute("aria-hidden");
        viajando = false;
        boton.focus({preventScroll:true});
    }, movimientoReducido.matches ? 0 : 2400);
}
finCarta.addEventListener("click", volverConCorazon);
