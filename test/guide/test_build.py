"""Tests of guide/build.py: the versioned page must match its sources (GUI-002)."""

import pathlib
import subprocess
import sys
import tempfile
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[2]
GUIDE = ROOT / "guide"
FIX = "How to fix: run python3 guide/build.py, then commit the page with its sources."


class BuildTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with tempfile.TemporaryDirectory() as folder:
            out = pathlib.Path(folder) / "guide.html"
            subprocess.run(
                [sys.executable, str(GUIDE / "build.py"), str(out)],
                check=True,
                stdout=subprocess.DEVNULL,
            )
            cls.built = out.read_bytes()

    def test_versioned_page_is_up_to_date(self):
        versioned = (GUIDE / "la-quete-des-createurs.html").read_bytes()
        # Not assertEqual: its message would print the whole page.
        self.assertTrue(versioned == self.built, f"the page differs from guide/src. {FIX}")

    def test_every_script_is_included(self):
        # build.py lists the scripts by name: a new file could be forgotten.
        page = self.built.decode("utf-8")
        for path in sorted((GUIDE / "src").glob("*.js")):
            with self.subTest(script=path.name):
                included = path.read_text(encoding="utf-8").strip() in page
                self.assertTrue(included, "add this file to the list in guide/build.py")

    def test_fonts_are_embedded(self):
        page = self.built.decode("utf-8")
        for placeholder in ("__PIXELIFY__", "__PRESS__"):
            self.assertNotIn(f"base64,{placeholder}", page)
        self.assertEqual(page.count("url(data:font/woff2;base64,d09GMg"), 2)


if __name__ == "__main__":
    unittest.main()
