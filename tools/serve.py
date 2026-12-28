"""Local preview: python tools/serve.py"""
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path[:0] = [str(ROOT), str(ROOT / "api")]
from type import handler

class Local(SimpleHTTPRequestHandler):
    def __init__(self, *args):
        super().__init__(*args, directory=str(ROOT))
    def do_GET(self):
        (handler.do_GET if self.path.startswith("/api/type") else SimpleHTTPRequestHandler.do_GET)(self)

print("http://localhost:8000")
HTTPServer(("localhost", 8000), Local).serve_forever()
