import json, re, unittest, xml.dom.minidom
from pathlib import Path
from loom import CURSORS, EFFECTS, FONTS, FRAMES, THEMES, meta, render, respond

ROOT = Path(__file__).resolve().parent.parent

class Loom(unittest.TestCase):
    def test_every_look_is_valid_svg(self):
        for effect in EFFECTS:
            for frame in FRAMES:
                for extra in ("", "&multiline=true", "&repeat=false&color=f00,0f0"):
                    xml.dom.minidom.parseString(render(f"lines=a+%3C+b;two&effect={effect}&frame={frame}{extra}", embed=False))

    def test_control_characters(self):
        self.assertIn(">ab<", render("lines=a%00%0Bb", embed=False))

    def test_bad_input(self):
        self.assertEqual(respond("size=9999", embed=False)[0], 400)
        self.assertEqual(respond("color=%22%3E", embed=False)[0], 400)
        body = respond("size=x&format=json", embed=False)[2]
        self.assertEqual(json.loads(body), {"error": "size must be a number", "param": "size"})

    def test_cache_and_download(self):
        etag = respond("lines=hi", embed=False)[1]["ETag"]
        self.assertEqual(respond("lines=hi", etag, embed=False)[0], 304)
        self.assertIn("attachment", respond("download=true", embed=False)[1]["Content-Disposition"])

    def test_separator_and_case(self):
        svg = render("lines=a;b|c&separator=|&font=fira+code&effect=FADE", embed=False)
        self.assertIn(">a;b<", svg)
        self.assertIn(">c<", svg)

    def test_meta(self):
        self.assertIn("film", json.loads(meta()[2])["frames"])

    def test_builder_matches_api(self):
        source = (ROOT / "src" / "data.ts").read_text(encoding="utf-8")
        data = {name: json.loads(value) for name, value in re.findall(r"const (\w+)[^=\n]*= ([\[{].*);$", source, re.M)}
        self.assertEqual(data["EFFECTS"], list(EFFECTS))
        self.assertEqual(data["FRAMES"], list(FRAMES))
        self.assertEqual(data["CURSORS"], list(CURSORS))
        self.assertEqual(data["FONTS"], list(FONTS))
        self.assertEqual(list(data["THEMES"]), list(THEMES))

    def test_page_files(self):
        page = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="style.css"', page)
        self.assertIn('src="dist/app.js"', page)

if __name__ == "__main__":
    unittest.main()
