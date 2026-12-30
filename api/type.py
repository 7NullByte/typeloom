import os, sys
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlsplit
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from loom import respond

class handler(BaseHTTPRequestHandler):
    def do_GET(self, body=True):
        status, headers, data = respond(urlsplit(self.path).query, self.headers.get("If-None-Match", ""))
        self.send_response(status)
        for name, value in headers.items():
            self.send_header(name, value)
        self.end_headers()
        if body:
            self.wfile.write(data)

    def do_HEAD(self):
        handler.do_GET(self, body=False)
