from pathlib import Path
import subprocess
import threading
import uuid

import yt_dlp


# Pasta de download na pasta HOME do usuário
DOWNLOAD_DIR = Path.home() / "Downloads_YTDLP"

# Cria automaticamente a pasta
DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)


# Guarda o estado dos downloads
jobs = {}

# Lock para evitar problemas de concorrência
jobs_lock = threading.Lock()


def check_ffmpeg():
    """
    Verifica se o FFmpeg está instalado e disponível no PATH.
    """

    try:
        result = subprocess.run(
            ["ffmpeg", "-version"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            timeout=5
        )

        return result.returncode == 0

    except (
        FileNotFoundError,
        subprocess.TimeoutExpired,
        OSError
    ):
        return False


def update_job(job_id, **data):
    """
    Atualiza o estado de um job.
    """

    with jobs_lock:
        if job_id in jobs:
            jobs[job_id].update(data)


def progress_hook(job_id):
    """
    Callback chamado pelo yt-dlp durante o download.
    """

    def hook(data):

        status = data.get("status")

        if status == "downloading":

            downloaded = data.get("downloaded_bytes", 0)
            total = data.get("total_bytes") or data.get(
                "total_bytes_estimate",
                0
            )

            percentage = 0

            if total:
                percentage = downloaded / total * 100

            speed = data.get("speed")
            eta = data.get("eta")

            update_job(
                job_id,
                status="downloading",
                progress=round(percentage, 1),
                speed=speed,
                eta=eta
            )

        elif status == "finished":

            update_job(
                job_id,
                status="processing",
                progress=100
            )

    return hook


def get_format(format_type, quality):
    """
    Cria o format selector utilizado pelo yt-dlp.
    """

    if format_type == "mp3":

        return "bestaudio/best"

    # Melhor qualidade disponível
    if quality == "best":

        return (
            "bestvideo+bestaudio/"
            "best"
        )

    # Qualidade específica
    try:
        height = int(quality)

        return (
            f"bestvideo[height<={height}]"
            f"+bestaudio/"
            f"best[height<={height}]"
        )

    except ValueError:

        return "bestvideo+bestaudio/best"


def build_options(job_id, format_type, quality):
    """
    Monta as opções do yt-dlp.
    """

    options = {
        "format": get_format(format_type, quality),

        "outtmpl": str(
            DOWNLOAD_DIR / "%(title)s.%(ext)s"
        ),

        "noplaylist": False,

        "progress_hooks": [
            progress_hook(job_id)
        ],

        "quiet": True,

        "no_warnings": True,

        "continuedl": True,

        "retries": 3,

        "fragment_retries": 3,

        "ignoreerrors": False,

        "windowsfilenames": True,
    }

    if format_type == "mp4":

        options.update({
            "merge_output_format": "mp4"
        })

    elif format_type == "mp3":

        options.update({
            "postprocessors": [
                {
                    "key": "FFmpegExtractAudio",
                    "preferredcodec": "mp3",
                    "preferredquality": "192"
                }
            ]
        })

    return options


def download(job_id, url, format_type, quality):
    """
    Executa o download.
    """

    try:

        # Verifica FFmpeg para operações que precisam dele
        if not check_ffmpeg():

            if format_type in ("mp3", "mp4"):

                raise RuntimeError(
                    "FFmpeg não foi encontrado. "
                    "Instale o FFmpeg e adicione-o ao PATH."
                )

        update_job(
            job_id,
            status="starting",
            progress=0
        )

        options = build_options(
            job_id,
            format_type,
            quality
        )

        with yt_dlp.YoutubeDL(options) as ydl:

            info = ydl.extract_info(
                url,
                download=True
            )

            if info is None:

                raise RuntimeError(
                    "Não foi possível obter informações do vídeo."
                )

        update_job(
            job_id,
            status="completed",
            progress=100
        )

    except yt_dlp.utils.DownloadError as error:

        update_job(
            job_id,
            status="error",
            error=str(error)
        )

    except Exception as error:

        update_job(
            job_id,
            status="error",
            error=str(error)
        )


def start_download(url, format_type, quality):
    """
    Cria um novo job e inicia o download em uma thread.
    """

    job_id = str(uuid.uuid4())

    with jobs_lock:

        jobs[job_id] = {
            "id": job_id,
            "status": "queued",
            "progress": 0,
            "error": None
        }

    thread = threading.Thread(
        target=download,
        args=(
            job_id,
            url,
            format_type,
            quality
        ),
        daemon=True
    )

    thread.start()

    return job_id


def get_job(job_id):
    """
    Retorna o estado atual de um download.
    """

    with jobs_lock:

        job = jobs.get(job_id)

        if job is None:
            return None

        return job.copy()
