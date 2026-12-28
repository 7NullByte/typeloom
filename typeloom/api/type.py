import os, sys
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlsplit
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from loom import respond

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        status, body = respond(urlsplit(self.path).query)
        self.send_response(status)
        self.send_header("Content-Type", "image/svg+xml; charset=utf-8")
        self.send_header("Cache-Control", "public, max-age=86400, s-maxage=86400" if status == 200 else "no-store")
        self.send_header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; font-src data:")
        self.end_headers()
        self.wfile.write(body.encode())
