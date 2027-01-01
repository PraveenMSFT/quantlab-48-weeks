"""Check QuantLab notebooks with Python 3.10+ and the standard library.

By default only the notebook layout and Python syntax are checked. --run
executes trusted Python in the current process. The socket guard catches
accidental network use, but is not a security sandbox.
"""
import argparse
import ast
from collections import Counter
from contextlib import redirect_stdout
from io import StringIO
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
WEEKS = sorted([f"{i:02}" for i in range(1, 49)] +
               "03A 04A 05A 06A 06B 10A 14A 18A 22A 24A 27A 28A 28B 29A 30A 41A".split())


def week_code(value):
    code = value.upper().removeprefix("W")
    return code.zfill(2) if code.isdecimal() else code


def offline(event, args):
    if event.startswith("socket."):
        raise PermissionError("Network access is disabled for the offline lab run")


def read_cells(path):
    nb = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(nb, dict) or nb.get("nbformat") != 4:
        raise ValueError("Expected a Jupyter notebook in format 4")
    minor = nb.get("nbformat_minor")
    if not isinstance(minor, int) or not isinstance(nb.get("metadata"), dict):
        raise ValueError("Missing notebook metadata or minor version")
    cells = nb.get("cells")
    if not isinstance(cells, list) or not cells:
        raise ValueError("Notebook has no cells")
    identifiers = set()
    for number, cell in enumerate(cells, 1):
        if not isinstance(cell, dict) or not isinstance(cell.get("metadata"), dict):
            raise ValueError(f"Cell {number} has invalid metadata")
        if minor >= 5:
            identifier = cell.get("id")
            if not isinstance(identifier, str) or not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", identifier):
                raise ValueError(f"Cell {number} has an invalid identifier")
            if identifier in identifiers:
                raise ValueError(f"Duplicate cell ID {identifier}")
            identifiers.add(identifier)
        kind = cell.get("cell_type")
        if kind not in {"markdown", "code", "raw"}:
            raise ValueError(f"Unknown type in cell {number}")
        source = cell.get("source")
        if isinstance(source, list) and all(isinstance(s, str) for s in source):
            source = "".join(source)
        if not isinstance(source, str):
            raise ValueError(f"Invalid source in cell {number}")
        if kind == "code":
            if not isinstance(cell.get("outputs"), list) or "execution_count" not in cell:
                raise ValueError(f"Missing outputs or execution count in cell {number}")
            if cell["execution_count"] is not None and not isinstance(cell["execution_count"], int):
                raise ValueError(f"Invalid execution count in cell {number}")
        yield number, kind, source


def inspect_notebook(week, path):
    counts = Counter()
    programs = []
    for number, kind, source in read_cells(path):
        if kind == "markdown":
            if re.match(r"^##\s+\d+\.\s+Implement\b", source.lstrip()):
                counts["exercises"] += 1
            continue
        if kind != "code":
            continue
        filename = f"week-{week}/lab.ipynb cell {number}"
        tree = ast.parse(source, filename)
        # Only count the supplied check cells, not the student's own assertions.
        grader = "Pending" in source and any(isinstance(n, ast.Assert) for n in ast.walk(tree))
        programs.append((number, compile(tree, filename, "exec"), grader))
        counts["code"] += 1
        counts["checks"] += int(grader)
    if not counts["exercises"] or counts["exercises"] != counts["checks"]:
        raise ValueError("Expected one supplied check cell for each Implement heading")
    if counts["code"] < 1 + 2 * counts["checks"]:
        raise ValueError("Expected a setup and an implementation for each check")
    return programs, counts


def execute(programs, counts):
    scope = {"__name__": "__main__"}
    for number, program, grader in programs:
        output = StringIO()
        try:
            with redirect_stdout(output):
                exec(program, scope)
        except (Exception, SystemExit) as error:
            raise RuntimeError(f"cell {number}, {type(error).__name__}: {error}") from error
        if grader:
            messages = output.getvalue().splitlines()
            if any(line.lstrip().startswith("Pending") for line in messages):
                counts["pending"] += 1
            elif any(line.lstrip().startswith("Passed") for line in messages):
                counts["passed"] += 1
            else:
                raise ValueError(f"Cell {number} did not report a check status")


def summary(stats, run):
    text = (f"{stats['code']} code cells, {stats['exercises']} exercises, "
            f"{stats['checks']} check cells")
    if run:
        text += f" | {stats['passed']} passed, {stats['pending']} pending"
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--week", type=week_code, metavar="ID", help="Week code, e.g. 6 or 06B")
    parser.add_argument("--run", action="store_true", help="Run trusted notebook cells in order")
    args = parser.parse_args()
    if args.week is not None and args.week not in WEEKS:
        parser.error("Choose one of: " + ", ".join(WEEKS))
    if args.run:
        if not __debug__:
            parser.error("Disable Python optimisation so exercise assertions are active")
        sys.addaudithook(offline)
    selected = [args.week] if args.week is not None else WEEKS
    totals = Counter()
    failed = 0
    for week in selected:
        path = ROOT / "weeks" / f"week-{week}" / "lab.ipynb"
        try:
            programs, stats = inspect_notebook(week, path)
            if args.run:
                execute(programs, stats)
            print(f"W{week}  {summary(stats, args.run)}")
            totals.update(stats)
        except Exception as error:
            print(f"W{week}  ERROR  {error}", file=sys.stderr)
            failed += 1
    print(f"Total for {len(selected)-failed}/{len(selected)} notebooks: {summary(totals, args.run)}")
    if args.run and totals["pending"]:
        print("Pending means a starter exercise is unfinished. It is not a pass or a runtime failure.")
    return int(failed > 0)


if __name__ == "__main__":
    raise SystemExit(main())
