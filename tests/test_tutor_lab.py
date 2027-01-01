"""Run from the repository root with python -B -m unittest discover -s tests."""
from contextlib import redirect_stderr, redirect_stdout
import io
import json
import sys
import unittest
from unittest.mock import patch

from tools import tutor_lab as lab


def code(source, *outputs):
    return dict(cell_type="code", source=source, outputs=list(outputs))


def notebook(*cells):
    return dict(nbformat=4, cells=list(cells))


class LabInspectorTests(unittest.TestCase):
    def test_offline_read_only_and_private(self):
        sample = notebook(
            dict(cell_type="markdown", source="## PRIVATE observations"),
            code(["raise RuntimeError('PRIVATE')\n",
                  "def posterior(p: 'PRIVATE', /, hit='PRIVATE', *, x=None):\n",
                  "    # TODO: PRIVATE approach\n", "    return None"]),
            dict(code("posterior(0.2)",
                      dict(output_type="error", traceback=["PRIVATE traceback"]),
                      dict(output_type="stream", text=["Pend", "ing PRIVATE"])),
                 execution_count=27),
            code("def confusion(: PRIVATE"),
        )
        before = json.dumps(sample)
        with redirect_stderr(io.StringIO()) as err, redirect_stdout(io.StringIO()) as out:
            report = lab.inspect_lab(3, sample)
        self.assertEqual(before, json.dumps(sample))
        self.assertNotIn("PRIVATE", report + err.getvalue() + out.getvalue())
        self.assertIn("posterior(p, /, hit=..., *, x=...)", report)
        self.assertIn("TODO marker, possible stub, saved Pending signal", report)
        self.assertIn("execution counts 1/3", report)
        self.assertIn("Saved error outputs 1", report)
        self.assertIn("Unparsed code cells 1", report)
        self.assertIn("definition missing or unparsed", report)

    def test_pending_in_source_is_not_a_saved_outcome(self):
        report = lab.inspect_lab(6, notebook(
            code("def family(m, alpha): return 123"),
            code("if family(20, .05) is None: print('Pending')",
                 dict(output_type="stream", text="Passed")),
            code("# TODO: add a case"),
        ))
        self.assertIn("Heuristics only", report)
        self.assertIn("no starter flags detected", report)
        self.assertIn("including extensions | 3", report)
        self.assertNotIn("Pending", report)
        self.assertNotIn("Passed", report)

    def test_stub_variants(self):
        for body in ["pass", "...", "raise NotImplementedError()", "return"]:
            with self.subTest(body=body):
                report = lab.inspect_lab(20, notebook(code("def walk(asks, units): " + body)))
                self.assertIn("possible stub", report)

    def test_malformed_notebook_never_echoes_input(self):
        with patch.object(sys, "argv", ["tutor_lab.py", "24"]), \
             patch.object(lab.Path, "read_text", return_value="PRIVATE malformed"), \
             redirect_stderr(io.StringIO()) as err:
            self.assertEqual(lab.main(), 1)
        self.assertNotIn("PRIVATE", err.getvalue())

    def test_reject_non_pilot_week_before_opening_file(self):
        with patch.object(sys, "argv", ["tutor_lab.py", "5"]), \
             patch.object(lab.Path, "read_text") as read, redirect_stderr(io.StringIO()), \
             self.assertRaises(SystemExit):
            lab.main()
        read.assert_not_called()

    def test_task_and_cli_agree(self):
        tasks = json.loads((lab.ROOT / ".vscode/tasks.json").read_text(encoding="utf-8"))
        picker = next(item for item in tasks["inputs"] if item["id"] == "tutorWeek")
        self.assertEqual(set(map(int, picker["options"])), {3, 6, 20, 24, 30})
        self.assertEqual(set(map(int, picker["options"])), set(lab.EXERCISES))
        for week in lab.EXERCISES:
            with patch.object(sys, "argv", ["tutor_lab.py", str(week)]), \
                 redirect_stdout(io.StringIO()) as out:
                self.assertEqual(lab.main(), 0)
            self.assertIn(f"Week {week:02d}", out.getvalue())
