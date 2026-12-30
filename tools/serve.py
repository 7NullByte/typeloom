import importlib.util, sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

def load(name):
    spec = importlib.util.spec_from_file_location(f"api_{name}", ROOT / "api" / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.handler

ROUTES = {"/api/type": load("type"), "/api/meta": load("meta")}

class Local(SimpleHTTPRequestHandler):
    def __init__(self, *args):
        super().__init__(*args, directory=str(ROOT))

    def do_GET(self):
        route = ROUTES.get(self.path.split("?")[0])
        (route.do_GET if route else SimpleHTTPRequestHandler.do_GET)(self)

    def do_HEAD(self):
        route = ROUTES.get(self.path.split("?")[0])
        (route.do_HEAD if hasattr(route, "do_HEAD") else SimpleHTTPRequestHandler.do_HEAD)(self)

print("http://localhost:8000")
ThreadingHTTPServer(("localhost", 8000), Local).serve_forever()
