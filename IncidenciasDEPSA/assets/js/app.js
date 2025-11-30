/* ============================================================
   GENERAR NÚMERO DE TICKET
============================================================ */
function generarTicket() {
    let contador = localStorage.getItem("contadorTickets") || 1;
    let ticket = "TCK-" + String(contador).padStart(4, "0");
    localStorage.setItem("contadorTickets", Number(contador) + 1);
    return ticket;
}

/* ============================================================
   MATRIZ IMPACTO - URGENCIA (TO-BE)
============================================================ */
function calcularPrioridad(impacto, urgencia) {

    // MATRIZ EXACTA DE TU TRABAJO
    if (impacto === "Alto" && urgencia === "Alta") {
        return { prioridad: "Crítica", sla: "≤ 2 h" };
    }

    if (impacto === "Alto" && urgencia === "Media") {
        return { prioridad: "Alta", sla: "≤ 4 h" };
    }

    if (impacto === "Medio" && urgencia === "Media") {
        return { prioridad: "Media", sla: "≤ 8 h" };
    }

    if (impacto === "Bajo" && urgencia === "Baja") {
        return { prioridad: "Baja", sla: "≤ 24 h" };
    }

    // OPCIONAL: casos no especificados
    return { prioridad: "Media", sla: "≤ 12 h" };
}

/* ============================================================
   ASIGNACIÓN AUTOMÁTICA DE TÉCNICOS
============================================================ */
function asignarTecnico(categoria) {
    switch (categoria) {
        case "Hardware":
            return "Técnico de Soporte - Juan Pérez";
        case "Software":
            return "Analista Funcional - María Torres";
        case "Red":
            return "Infraestructura - Carlos Rivera";
        case "Correo":
            return "Administrador de Correo - Luis Salas";
        case "Accesos":
            return "Seguridad TI - Andrea Díaz";
        default:
            return "Mesa de Ayuda TI";
    }
}

/* ============================================================
   CAPTURA DEL FORMULARIO (index.html)
============================================================ */
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formIncidencia");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            // DATOS DEL USUARIO
            const nombre = document.getElementById("nombre").value;
            const area = document.getElementById("area").value;
            const correo = document.getElementById("correo").value;
            const telefono = document.getElementById("telefono").value;

            // DETALLES
            const categoria = document.getElementById("categoria").value;
            const impacto = document.getElementById("impacto").value;
            const urgencia = document.getElementById("urgencia").value;
            const descripcion = document.getElementById("descripcion").value;

            // PROCESAMIENTO
            const ticket = generarTicket();
            const datoPrioridad = calcularPrioridad(impacto, urgencia);
            const tecnico = asignarTecnico(categoria);

            // GUARDAR EN LOCALSTORAGE
            let lista = JSON.parse(localStorage.getItem("tickets")) || [];

            lista.push({
                ticket,
                nombre,
                area,
                correo,
                telefono,
                categoria,
                impacto,
                urgencia,
                prioridad: datoPrioridad.prioridad,
                sla: datoPrioridad.sla,
                descripcion,
                tecnico,
                estado: "Pendiente",
                fecha: new Date().toLocaleString()
            });

            localStorage.setItem("tickets", JSON.stringify(lista));

            // REDIRECCIÓN A CONFIRMACIÓN
            window.location.href =
                `confirmacion.html?t=${ticket}&p=${datoPrioridad.prioridad}&sla=${datoPrioridad.sla}&tec=${tecnico}`;
        });
    }

    /* ============================================================
       CARGAR HISTORIAL (historial.html)
    ============================================================ */
    const tabla = document.getElementById("tablaTickets");
    if (tabla) {
        let lista = JSON.parse(localStorage.getItem("tickets")) || [];

        lista.forEach(t => {
            tabla.innerHTML += `
                <tr>
                    <td>${t.ticket}</td>
                    <td>${t.nombre}</td>
                    <td>${t.area}</td>
                    <td>${t.categoria}</td>
                    <td>${t.prioridad}</td>
                    <td>${t.sla}</td>
                    <td>${t.estado}</td>
                    <td>${t.fecha}</td>
                </tr>
            `;
        });
    }
});
