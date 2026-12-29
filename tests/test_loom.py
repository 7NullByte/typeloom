import unittest, xml.dom.minidom
from loom import EFFECTS, FRAMES, render, respond

class Loom(unittest.TestCase):
    def test_every_look_is_valid_svg(self):
        for effect in EFFECTS:
            for frame in FRAMES:
                for extra in ("", "&multiline=true", "&repeat=false&color=f00,0f0"):
                    xml.dom.minidom.parseString(render(f"lines=a+%3C+b;two&effect={effect}&frame={frame}{extra}", embed=False))

    def test_page_files(self):
        page = open("index.html", encoding="utf-8").read()
        self.assertIn('href="style.css"', page)
        self.assertIn('src="app.js"', page)

    def test_bad_input(self):
        self.assertEqual(respond("size=9999")[0], 400)
        self.assertEqual(respond("color=%22%3E")[0], 400)

if __name__ == "__main__":
    unittest.main()
