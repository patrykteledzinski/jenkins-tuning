#!/usr/bin/env python3
"""Głos Alfreda — mały serwer TTS (Piper) dla motywu Jaskinia.

GET /tts?text=...   → audio/wav (z cache na dysku)
GET /health         → ok
GET /               → strona testowa
"""
import hashlib, io, os, threading, wave
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
from piper import PiperVoice, SynthesisConfig

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.environ.get("ALFRED_VOICE", os.path.join(HERE, "voices", "pl_PL-darkman-medium.onnx"))
CACHE = os.environ.get("ALFRED_CACHE", os.path.join(HERE, "cache"))
PORT = int(os.environ.get("ALFRED_PORT", "8146"))
MAX_LEN = 600
CFG = SynthesisConfig(length_scale=1.12, noise_scale=0.6, noise_w_scale=0.7)  # wolniej, spokojniej

os.makedirs(CACHE, exist_ok=True)
voice = PiperVoice.load(MODEL)
lock = threading.Lock()  # model ONNX: jedna synteza naraz

PAGE = """<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Głos Alfreda</title><style>body{font:18px Georgia,serif;background:#0b0a0e;color:#ece4c8;max-width:640px;margin:40px auto;padding:0 16px}
textarea{width:100%;font:inherit;padding:10px;border-radius:10px;border:2px solid #d4af37;background:#15151b;color:inherit}
button{font:700 1rem Georgia,serif;padding:8px 18px;border-radius:10px;border:2px solid #1b1406;background:linear-gradient(#ffe7a1,#d4af37 55%,#9c7416);cursor:pointer;margin-top:10px}
h1{color:#f5d77a}</style><h1>🎩 Głos Alfreda</h1><p>Lokalny syntezator Piper, głos pl_PL darkman.</p>
<textarea id=t rows=3>Herbata podana, paniczu. Złoto wypolerowane.</textarea><br><button onclick="new Audio('/tts?text='+encodeURIComponent(t.value)).play()">▶ Powiedz</button></html>"""


def synth(text: str) -> bytes:
    key = hashlib.sha1((MODEL + "|" + text).encode()).hexdigest()
    path = os.path.join(CACHE, key + ".wav")
    if os.path.exists(path):
        with open(path, "rb") as f:
            return f.read()
    buf = io.BytesIO()
    with lock, wave.open(buf, "wb") as wav:
        voice.synthesize_wav(text, wav, syn_config=CFG)
    data = buf.getvalue()
    tmp = path + ".tmp"
    with open(tmp, "wb") as f:
        f.write(data)
    os.replace(tmp, path)
    return data


class H(BaseHTTPRequestHandler):
    def send(self, code, body, ctype):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "public, max-age=86400")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        u = urlparse(self.path)
        if u.path == "/health":
            return self.send(200, b"ok", "text/plain")
        if u.path == "/":
            return self.send(200, PAGE.encode(), "text/html; charset=utf-8")
        if u.path == "/tts":
            text = (parse_qs(u.query).get("text") or [""])[0].strip()[:MAX_LEN]
            if not text:
                return self.send(400, b"brak tekstu", "text/plain; charset=utf-8")
            try:
                return self.send(200, synth(text), "audio/wav")
            except Exception as e:  # noqa: BLE001
                return self.send(500, str(e).encode(), "text/plain; charset=utf-8")
        self.send(404, b"nie ma", "text/plain; charset=utf-8")

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    print(f"Głos Alfreda: http://0.0.0.0:{PORT}/  model={os.path.basename(MODEL)}", flush=True)
    ThreadingHTTPServer(("0.0.0.0", PORT), H).serve_forever()
