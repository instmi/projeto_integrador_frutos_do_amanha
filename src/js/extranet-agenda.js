
"use strict";

// =======================================
// DADOS DOS EVENTOS
// =======================================

const events = [
    {
        id: "kits",
        date: "2026-09-02",
        title: "Kits de Higiene",
        short: "Kits de Higiene",
        type: "oficina",
        category: "Solidariedade",
        time: "09h às 11h",
        place: "Centro Comunitário",
        description: "Organização e distribuição de kits de higiene para famílias atendidas.",
        note: "Chegue com 15 minutos de antecedência.",
        filled: 12,
        capacity: 20
    },
    {
        id: "composta",
        date: "2026-09-05",
        title: "Oficina de Compostagem",
        short: "Compostagem",
        type: "mutirao",
        category: "Agroecologia",
        time: "08h30 às 11h",
        place: "Horta Comunitária",
        description: "Aprenda técnicas simples de compostagem e aproveitamento de resíduos orgânicos.",
        note: "Use calçados fechados.",
        filled: 16,
        capacity: 25
    },
    {
        id: "escola",
        date: "2026-09-09",
        title: "Oficina de Material Escolar",
        short: "Material Escolar",
        type: "oficina",
        category: "Educação",
        time: "14h às 17h",
        place: "Centro Comunitário Sede",
        description: "Preparação de materiais escolares para crianças e jovens atendidos.",
        note: "Materiais serão disponibilizados pela organização.",
        filled: 8,
        capacity: 20
    },
    {
        id: "roda",
        date: "2026-09-12",
        title: "Roda de Convivência",
        short: "Roda de Convivência",
        type: "convivencia",
        category: "Convivência",
        time: "10h às 12h",
        place: "Parque Municipal",
        description: "Encontro de integração e escuta da comunidade.",
        note: "Atividade aberta ao público.",
        filled: 10,
        capacity: 30
    },
    {
        id: "feira",
        date: "2026-09-19",
        title: "Feira Bazar Primavera",
        short: "Feira Bazar Primavera",
        type: "convivencia",
        category: "Convivência",
        time: "10h às 16h",
        place: "Praça Central",
        description: "Feira solidária e bazar comunitário.",
        note: "Traga sua sacola reutilizável.",
        filled: 14,
        capacity: 30
    },
    {
        id: "horta",
        date: "2026-09-27",
        title: "Mutirão da Horta Comunitária",
        short: "Horta Comunitária",
        type: "mutirao",
        category: "Agroecologia",
        time: "08h00 às 12h00",
        place: "Praça do Ipê · R. das Acácias, 140 (Gazebo Central)",
        description: "Plantio de mudas agroecológicas, estruturação de leitos elevados e troca de conhecimentos com moradores da comunidade Ipê.",
        note: "Recomendamos levar garrafa d'água e chapéu ou boné.",
        filled: 22,
        capacity: 30
    },
    {
        id: "reforco",
        date: "2026-10-04",
        title: "Oficina de reforço escolar e leitura viva",
        short: "Reforço Escolar",
        type: "oficina",
        category: "Educação",
        time: "14h às 17h",
        place: "Centro Comunitário Sede",
        description: "Apoio a jovens e crianças em atividades de reforço escolar e leitura.",
        note: "Materiais pedagógicos serão fornecidos.",
        filled: 0,
        capacity: 12
    },
    {
        id: "familia",
        date: "2026-10-12",
        title: "Dia da família e do cuidado",
        short: "Dia da Família",
        type: "convivencia",
        category: "Solidariedade & Cultura",
        time: "09h às 16h",
        place: "Parque Municipal",
        description: "Piquenique comunitário e atendimentos de saúde para as famílias.",
        note: "Evento livre e aberto à comunidade.",
        filled: 0,
        capacity: 0
    }
];

// =======================================
// CONFIGURAÇÕES E FUNÇÕES AUXILIARES
// =======================================

const months = [
    "Janeiro", "Fevereiro", "Março", "Abril",
    "Maio", "Junho", "Julho", "Agosto",
    "Setembro", "Outubro", "Novembro", "Dezembro"
];

const weekdays = [
    "Domingo", "Segunda-feira", "Terça-feira",
    "Quarta-feira", "Quinta-feira", "Sexta-feira",
    "Sábado"
];

const pad = n => String(n).padStart(2, "0");

const dateKey = (y, m, d) =>
    `${y}-${pad(m + 1)}-${pad(d)}`;

const parseDate = s => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
};

const $ = id => document.getElementById(id);

// Estado inicial do calendário
let visible = new Date(2026, 8, 1);
let selected = events.find(e => e.id === "horta");
let view = "month";

// =======================================
// RENDERIZAR CALENDÁRIO
// =======================================

function renderCalendar() {

    const y = visible.getFullYear();
    const m = visible.getMonth();

    $("month-title").textContent = `${months[m]} ${y}`;

    const grid = $("calendar-grid");
    grid.replaceChildren();

    const offset = new Date(y, m, 1).getDay();
    const total = new Date(y, m + 1, 0).getDate();

    const cells = Math.ceil((offset + total) / 7) * 7;

    const today = new Date();

    for (let i = 0; i < cells; i++) {

        const d = i - offset + 1;
        const date = new Date(y, m, d);

        const inside = date.getMonth() === m;

        const key = dateKey(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        );

        const event = events.find(e => e.date === key);

        const cell = document.createElement("button");
        cell.type = "button";

        cell.className = "day"
            + (!inside ? " outside" : "")
            + (event && selected.id === event.id ? " selected" : "")
            + (today.toDateString() === date.toDateString() ? " today" : "");

        cell.setAttribute(
            "aria-label",
            `${date.getDate()} de ${months[date.getMonth()]}${event ? ", " + event.title : ""}`
        );

        const number = document.createElement("span");
        number.className = "day-number";

        number.textContent = inside
            ? d
            : `${pad(date.getDate())} ${months[date.getMonth()].slice(0, 3)}`;

        cell.append(number);

        // Marca o dia atual
        if (inside && today.toDateString() === date.toDateString()) {

            const label = document.createElement("span");
            label.className = "today-label";
            label.textContent = "HOJE";

            cell.append(label);
        }

        // Adiciona evento ao dia
        if (event) {

            const indicator = document.createElement("span");
            indicator.className = "event-indicator " + event.type;

            cell.append(indicator);

            const chip = document.createElement("span");
            chip.className = "event-chip " + event.type;

            chip.textContent =
                `${event.time.split(" ")[0]} · ${event.short}`;

            cell.append(chip);

            cell.addEventListener("click", () => {
                selectEvent(event);
            });

        } else if (inside) {

            const empty = document.createElement("span");
            empty.className = "no-events";
            empty.textContent = "Sem eventos";

            cell.append(empty);
        }

        grid.append(cell);
    }
}

// =======================================
// VISUALIZAÇÃO EM LISTA
// =======================================

function renderList() {

    const list = $("list-view");
    list.replaceChildren();

    const items = events.filter(e =>
        view === "list" ||
        e.date.slice(0, 7) === dateKey(
            visible.getFullYear(),
            visible.getMonth(),
            1
        ).slice(0, 7)
    );

    for (const e of items) {

        const btn = document.createElement("button");
        btn.className = "list-event";
        btn.type = "button";

        const left = document.createElement("span");
        const title = document.createElement("strong");
        const meta = document.createElement("small");

        title.textContent = e.title;

        meta.textContent =
            `${parseDate(e.date).toLocaleDateString("pt-BR")} · ${e.time} · ${e.place}`;

        left.append(title, meta);
        btn.append(left);

        const arrow = document.createElement("span");
        arrow.textContent = "→";

        btn.append(arrow);

        btn.addEventListener("click", () => {
            selectEvent(e);
        });

        list.append(btn);
    }
}

// =======================================
// SELECIONAR EVENTO
// =======================================

function selectEvent(e) {

    selected = e;

    const d = parseDate(e.date);

    $("feature-title").textContent = e.title;
    $("feature-description").textContent = e.description;

    $("feature-date").textContent =
        `${weekdays[d.getDay()]}, ${d.getDate()} de ${months[d.getMonth()]}`;

    $("feature-time").textContent = e.time;
    $("feature-place").textContent = e.place;
    $("feature-note").textContent = e.note;

    $("capacity-text").textContent = e.capacity
        ? `${e.filled} de ${e.capacity} voluntários`
        : "Evento livre";

    $("progress-bar").style.width = e.capacity
        ? `${Math.round(100 * e.filled / e.capacity)}%`
        : "100%";

    const diff = Math.ceil((d - new Date()) / 86400000);

    $("feature-countdown").textContent =
        diff > 0
            ? `⌛ Em ${diff} dias`
            : diff === 0
                ? "Hoje"
                : "Evento anterior";

    renderCalendar();
    renderList();
}

// =======================================
// PRÓXIMOS ENCONTROS
// =======================================

function renderEncounters() {

    const container = $("encounters-list");
    container.replaceChildren();

    const selectedEvents = events.filter(e =>
        ["horta", "reforco", "familia"].includes(e.id)
    );

    for (const e of selectedEvents) {

        const date = parseDate(e.date);

        const article = document.createElement("article");
        article.className = "encounter";

        const dateTile = document.createElement("div");
        dateTile.className = "date-tile";

        const dayNumber = document.createElement("strong");
        dayNumber.textContent = pad(date.getDate());

        const monthLabel = document.createElement("small");
        monthLabel.textContent =
            months[date.getMonth()].slice(0, 3).toUpperCase();

        dateTile.append(dayNumber, monthLabel);

        const info = document.createElement("div");
        info.className = "encounter-info";

        const meta = document.createElement("div");
        meta.className = "encounter-meta";

        const cat = document.createElement("span");
        cat.className = "category " + e.type;
        cat.textContent = e.category;

        meta.append(
            cat,
            document.createTextNode("◷ " + e.time)
        );

        const name = document.createElement("h3");
        name.textContent = e.title;

        const place = document.createElement("p");
        place.textContent = "♧ " + e.place;

        info.append(meta, name, place);

        const actions = document.createElement("div");
        actions.className = "encounter-actions";

        const spots = document.createElement("span");
        spots.className = "spots";

        spots.textContent = e.capacity
            ? `${e.capacity - e.filled} vagas`
            : "Evento livre";

        const btn = document.createElement("button");
        btn.type = "button";

        btn.className = e.id === "horta" ? "" : "details";

        btn.textContent = e.id === "horta"
            ? "Confirmar Presença →"
            : "Detalhes";

        btn.addEventListener("click", () => {

            selectEvent(e);

            if (e.id === "horta") {
                openSignup();
            }
        });

        actions.append(spots, btn);

        article.append(dateTile, info, actions);
        container.append(article);
    }
}

// =======================================
// JANELA DE INSCRIÇÃO
// =======================================

function openSignup() {

    $("dialog-description").textContent =
        selected.title + " — " +
        parseDate(selected.date).toLocaleDateString("pt-BR");

    $("signup-dialog").showModal();
}

// =======================================
// EXPORTAR EVENTO PARA AGENDA
// =======================================

function downloadICS() {

    const e = selected;

    const day = e.date.replaceAll("-", "");

    // Horários demonstrativos do arquivo original
    const times = [...e.time.matchAll(/(\d{1,2})h(\d{2})?/g)].map(m => `${m[1].padStart(2, "0")}${m[2] || "00"}00`);
    const start = `${day}T${times[0]}`;
    const end = `${day}T${times[1]}`;

    const safe = s => s
        .replaceAll("\\", "\\\\")
        .replaceAll(",", "\\,")
        .replaceAll(";", "\\;")
        .replaceAll("\n", "\\n");

    const content = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Frutos do Amanha//Agenda//PT",
        "BEGIN:VEVENT",

        `UID:${e.id}-${day}@frutosdoamanha.local`,

        `DTSTAMP:${new Date().toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}/, "")}`,

        `DTSTART:${start}`,
        `DTEND:${end}`,

        `SUMMARY:${safe(e.title)}`,

        `DESCRIPTION:${safe(
            e.description + " | Horário divulgado: " + e.time
        )}`,

        `LOCATION:${safe(e.place)}`,

        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob(
        [content],
        { type: "text/calendar;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "evento-frutos-do-amanha.ics";

    a.click();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}

// =======================================
// BOTÕES DE NAVEGAÇÃO
// =======================================

// Mês anterior
$("prev-month").addEventListener("click", () => {

    visible = new Date(
        visible.getFullYear(),
        visible.getMonth() - 1,
        1
    );

    renderCalendar();
});

// Próximo mês
$("next-month").addEventListener("click", () => {

    visible = new Date(
        visible.getFullYear(),
        visible.getMonth() + 1,
        1
    );

    renderCalendar();
});

// Voltar para o mês atual
$("today-btn").addEventListener("click", () => {

    const d = new Date();

    visible = new Date(
        d.getFullYear(),
        d.getMonth(),
        1
    );

    renderCalendar();
});

// =======================================
// ALTERNAR VISUALIZAÇÃO
// =======================================

document.querySelectorAll(".view-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        view = btn.dataset.view;

        document.querySelectorAll(".view-btn").forEach(b => {
            b.classList.toggle("active", b === btn);
        });

        $("month-view").hidden = view !== "month";
        $("list-view").hidden = view !== "list";

        if (view === "list") {
            renderList();
        }
    });
});

// =======================================
// BOTÕES DO EVENTO
// =======================================

$("register-btn").addEventListener("click", openSignup);

$("calendar-export").addEventListener("click", downloadICS);

// =======================================
// INICIALIZAÇÃO
// =======================================

renderEncounters();
selectEvent(selected);
