from pathlib import Path

from flask import (
    Flask,
    jsonify,
    request,
    send_from_directory
)

from downloader import (
    DOWNLOAD_DIR,
    check_ffmpeg,
    get_job,
    start_download
)


app = Flask(
    __name__,
    static_folder="../frontend",
    static_url_path=""
)


@app.route("/")
def index():
    return send_from_directory(
        app.static_folder,
        "index.html"
    )


@app.route("/api/health")
def health():

    return jsonify({
        "status": "ok",
        "ffmpeg": check_ffmpeg(),
        "download_directory": str(DOWNLOAD_DIR)
    })


@app.route("/api/download", methods=["POST"])
def create_download():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "Dados inválidos."
        }), 400

    url = data.get("url", "").strip()

    format_type = data.get(
        "format",
        "mp4"
    )

    quality = data.get(
        "quality",
        "best"
    )

    if not url:

        return jsonify({
            "error": "Informe a URL do vídeo ou playlist."
        }), 400

    if not url.startswith(("http://", "https://")):

        return jsonify({
            "error": "URL inválida."
        }), 400

    if format_type not in ("mp4", "mp3"):

        return jsonify({
            "error": "Formato inválido."
        }), 400

    allowed_qualities = {
        "best",
        "1080",
        "720",
        "480",
        "360"
    }

    if quality not in allowed_qualities:

        return jsonify({
            "error": "Qualidade inválida."
        }), 400

    job_id = start_download(
        url,
        format_type,
        quality
    )

    return jsonify({
        "success": True,
        "job_id": job_id
    })


@app.route("/api/download/<job_id>", methods=["GET"])
def download_status(job_id):

    job = get_job(job_id)

    if job is None:

        return jsonify({
            "error": "Download não encontrado."
        }), 404

    return jsonify(job)


@app.route("/api/files", methods=["GET"])
def list_files():

    files = []

    for file in DOWNLOAD_DIR.iterdir():

        if file.is_file():

            files.append({
                "name": file.name,
                "size": file.stat().st_size
            })

    return jsonify({
        "directory": str(DOWNLOAD_DIR),
        "files": files
    })


if __name__ == "__main__":

    print("=" * 50)
    print("yt-dlp Local")
    print("=" * 50)

    print(
        f"Pasta de downloads: {DOWNLOAD_DIR}"
    )

    if check_ffmpeg():

        print("FFmpeg: OK")

    else:

        print(
            "FFmpeg: NÃO ENCONTRADO"
        )

    print(
        "Servidor: http://127.0.0.1:5000"
    )

    print("=" * 50)

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )