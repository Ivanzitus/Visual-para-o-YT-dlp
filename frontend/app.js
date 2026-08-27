/* =========================================================
   ELEMENTOS
========================================================= */

const form =
    document.getElementById("downloadForm");

const urlInput =
    document.getElementById("url");

const formatSelect =
    document.getElementById("format");

const qualitySelect =
    document.getElementById("quality");

const downloadButton =
    document.getElementById("downloadButton");

const statusContainer =
    document.getElementById("statusContainer");

const statusText =
    document.getElementById("statusText");

const progressBar =
    document.getElementById("progressBar");

const progressPercentage =
    document.getElementById("progressPercentage");

const errorText =
    document.getElementById("errorText");

const downloadPath =
    document.getElementById("downloadPath");

const statusPill =
    document.getElementById("statusPill");

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    document.getElementById("themeIcon");

const animationToggle =
    document.getElementById("animationToggle");

const animationSwitch =
    document.getElementById("animationSwitch");

const clearUrl =
    document.getElementById("clearUrl");


/* =========================================================
   TEMA
========================================================= */

function getPreferredTheme() {

    const savedTheme =
        localStorage.getItem("theme");

    if (savedTheme === "light" ||
        savedTheme === "dark") {

        return savedTheme;
    }

    return "dark";
}


function applyTheme(theme) {

    document.documentElement
        .setAttribute(
            "data-theme",
            theme
        );


    localStorage.setItem(
        "theme",
        theme
    );


    if (theme === "light") {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Ativar tema escuro"
        );

        themeToggle.setAttribute(
            "title",
            "Tema escuro"
        );

    } else {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Ativar tema claro"
        );

        themeToggle.setAttribute(
            "title",
            "Tema claro"
        );
    }
}


function toggleTheme() {

    const currentTheme =
        document.documentElement
            .getAttribute("data-theme");

    const newTheme =
        currentTheme === "light"
            ? "dark"
            : "light";

    applyTheme(newTheme);
}


themeToggle.addEventListener(
    "click",
    toggleTheme
);


/* =========================================================
   ANIMAÇÃO
========================================================= */

function getAnimationPreference() {

    const saved =
        localStorage.getItem(
            "slimeAnimation"
        );


    /*
     * A animação é ativada por padrão.
     */

    if (saved === null) {

        return true;

    }


    return saved === "true";
}


function applyAnimationState(enabled) {

    if (enabled) {

        document.body.classList
            .remove(
                "animations-disabled"
            );

        animationSwitch.classList
            .add("active");

        animationToggle.setAttribute(
            "aria-pressed",
            "true"
        );

        animationToggle.setAttribute(
            "title",
            "Desativar animação"
        );

    } else {

        document.body.classList
            .add(
                "animations-disabled"
            );

        animationSwitch.classList
            .remove("active");

        animationToggle.setAttribute(
            "aria-pressed",
            "false"
        );

        animationToggle.setAttribute(
            "title",
            "Ativar animação"
        );
    }


    localStorage.setItem(
        "slimeAnimation",
        String(enabled)
    );
}


function toggleAnimation() {

    const enabled =
        !document.body.classList.contains(
            "animations-disabled"
        );

    applyAnimationState(
        !enabled
    );
}


animationToggle.addEventListener(
    "click",
    toggleAnimation
);


/* =========================================================
   URL INPUT
========================================================= */

urlInput.addEventListener(
    "input",
    () => {

        if (urlInput.value.trim()) {

            clearUrl.classList
                .remove("hidden");

        } else {

            clearUrl.classList
                .add("hidden");
        }
    }
);


clearUrl.addEventListener(
    "click",
    () => {

        urlInput.value = "";

        clearUrl.classList
            .add("hidden");

        urlInput.focus();
    }
);


/* =========================================================
   PROGRESSO
========================================================= */

function updateProgress(progress) {

    let value =
        Number(progress) || 0;


    value =
        Math.max(
            0,
            Math.min(
                100,
                value
            )
        );


    progressBar.style.width =
        `${value}%`;


    progressPercentage.textContent =
        `${value.toFixed(1)}%`;
}


/* =========================================================
   STATUS VISUAL
========================================================= */

function updateStatus(status) {

    const statusMap = {

        queued: {
            text: "Download na fila...",
            pill: "Na fila"
        },

        starting: {
            text: "Preparando download...",
            pill: "Preparando"
        },

        downloading: {
            text: "Baixando conteúdo...",
            pill: "Baixando"
        },

        processing: {
            text: "Processando arquivo...",
            pill: "Processando"
        },

        completed: {
            text: "Download concluído!",
            pill: "Concluído"
        },

        error: {
            text: "Ocorreu um erro.",
            pill: "Erro"
        }

    };


    const current =
        statusMap[status];


    if (!current) {
        return;
    }


    statusText.textContent =
        current.text;


    statusPill.textContent =
        current.pill;


    statusPill.dataset.status =
        status;
}


/* =========================================================
   HEALTH CHECK
========================================================= */

async function loadHealth() {

    try {

        const response =
            await fetch(
                "/api/health"
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                "Servidor indisponível."
            );
        }


        downloadPath.textContent =
            data.download_directory;


        /*
         * Aviso de FFmpeg.
         */

        if (!data.ffmpeg) {

            errorText.textContent =
                "FFmpeg não foi encontrado. " +
                "Instale o FFmpeg antes de realizar " +
                "downloads MP3/MP4.";

        }

    } catch (error) {

        console.error(
            "Health check:",
            error
        );

        downloadPath.textContent =
            "Não foi possível obter o caminho.";
    }
}


/* =========================================================
   CONSULTAR STATUS
========================================================= */

async function checkStatus(jobId) {

    try {

        const response =
            await fetch(
                `/api/download/${jobId}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "Erro ao consultar o download."
            );
        }


        updateStatus(
            data.status
        );


        if (
            data.status ===
            "downloading"
        ) {

            updateProgress(
                data.progress
            );
        }


        if (
            data.status ===
            "processing"
        ) {

            updateProgress(100);
        }


        /*
         * DOWNLOAD CONCLUÍDO
         */

        if (
            data.status ===
            "completed"
        ) {

            updateProgress(100);

            downloadButton.disabled =
                false;

            downloadButton.innerHTML = `
                <span class="button-icon">
                    ✓
                </span>

                <span>
                    Download concluído
                </span>

                <span class="button-arrow">
                    →
                </span>
            `;

            return;
        }


        /*
         * ERRO
         */

        if (
            data.status ===
            "error"
        ) {

            errorText.textContent =
                data.error ||
                "Erro desconhecido.";

            downloadButton.disabled =
                false;

            downloadButton.innerHTML = `
                <span class="button-icon">
                    ↻
                </span>

                <span>
                    Tentar novamente
                </span>

                <span class="button-arrow">
                    →
                </span>
            `;

            return;
        }


        /*
         * CONTINUAR CONSULTANDO
         */

        setTimeout(
            () => checkStatus(jobId),
            1000
        );


    } catch (error) {

        console.error(error);


        updateStatus("error");


        errorText.textContent =
            error.message;


        downloadButton.disabled =
            false;
    }
}


/* =========================================================
   INICIAR DOWNLOAD
========================================================= */

form.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        const url =
            urlInput.value.trim();


        const format =
            formatSelect.value;


        const quality =
            qualitySelect.value;


        if (!url) {

            urlInput.focus();

            return;
        }


        /*
         * Estado inicial
         */

        downloadButton.disabled =
            true;


        downloadButton.innerHTML = `
            <span class="button-icon">
                ◌
            </span>

            <span>
                Iniciando...
            </span>
        `;


        statusContainer.classList
            .remove("hidden");


        errorText.textContent =
            "";


        updateProgress(0);

        updateStatus(
            "starting"
        );


        try {

            const response =
                await fetch(
                    "/api/download",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify({
                                url,
                                format,
                                quality
                            })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    "Não foi possível iniciar o download."
                );
            }


            /*
             * Começa a consultar o job.
             */

            checkStatus(
                data.job_id
            );


        } catch (error) {

            console.error(error);


            updateStatus(
                "error"
            );


            errorText.textContent =
                error.message;


            downloadButton.disabled =
                false;


            downloadButton.innerHTML = `
                <span class="button-icon">
                    ↻
                </span>

                <span>
                    Tentar novamente
                </span>

                <span class="button-arrow">
                    →
                </span>
            `;
        }

    }
);


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

function initializeApplication() {

    /*
     * Tema
     */

    applyTheme(
        getPreferredTheme()
    );


    /*
     * Animação
     *
     * TRUE por padrão.
     */

    applyAnimationState(
        getAnimationPreference()
    );


    /*
     * Verificar backend
     */

    loadHealth();
}


initializeApplication();