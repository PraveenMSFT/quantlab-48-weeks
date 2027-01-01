"""Inspect a saved pilot notebook offline without running or modifying its cells."""
import argparse
import ast
import json
from pathlib import Path
import re
import sys
import warnings

ROOT = Path(__file__).resolve().parents[1]
# Keep the exercise list even if a cell was removed. Never print written notes,
# function bodies, annotations, default values or recorded outputs.
EXERCISES = {
    3: ("confusion", "posterior", "combine"),
    6: ("estimates", "t_summary", "family"),
    20: ("quote", "walk", "align"),
    24: ("visible", "as_known", "snapshot"),
    30: ("folds", "paired", "block_mean"),
}


def text(value):
    if isinstance(value, str):
        return value
    if isinstance(value, list) and all(isinstance(s, str) for s in value):
        return "".join(value)
    raise ValueError


def signature(fn):
    args = fn.args
    positional = args.posonlyargs + args.args
    parts = []
    for i, arg in enumerate(positional):
        parts.append(arg.arg + ("=..." if i >= len(positional) - len(args.defaults) else ""))
        if i + 1 == len(args.posonlyargs):
            parts.append("/")
    if args.vararg or args.kwonlyargs:
        parts.append("*" + (args.vararg.arg if args.vararg else ""))
    for arg, default in zip(args.kwonlyargs, args.kw_defaults):
        parts.append(arg.arg + ("=..." if default is not None else ""))
    if args.kwarg:
        parts.append("**" + args.kwarg.arg)
    return f"{fn.name}({', '.join(parts)})"


def placeholder(fn):
    last = fn.body[-1]
    if isinstance(last, ast.Return):
        return last.value is None or (isinstance(last.value, ast.Constant) and last.value.value is None)
    if isinstance(last, ast.Raise):
        exc = last.exc.func if isinstance(last.exc, ast.Call) else last.exc
        return isinstance(exc, ast.Name) and exc.id == "NotImplementedError"
    return isinstance(last, ast.Pass) or (
        isinstance(last, ast.Expr) and isinstance(last.value, ast.Constant)
        and last.value.value is Ellipsis
    )


def inspect_lab(week, notebook):
    if not isinstance(notebook, dict) or notebook.get("nbformat") != 4:
        raise ValueError
    cells = notebook.get("cells")
    if not isinstance(cells, list) or not all(isinstance(c, dict) for c in cells):
        raise ValueError
    names = EXERCISES[week]
    functions, pending, todo_cells = {}, set(), []
    code_count = recorded = errors = unparsed = 0
    for number, cell in enumerate(cells, 1):
        if cell.get("cell_type") != "code":
            continue
        code_count += 1
        recorded += type(cell.get("execution_count")) is int
        outputs = cell.get("outputs", [])
        if not isinstance(outputs, list) or not all(isinstance(o, dict) for o in outputs):
            raise ValueError
        errors += sum(o.get("output_type") == "error" for o in outputs)
        saved_pending = any(o.get("output_type") == "stream"
                            and re.search(r"(?m)^\s*Pending\b", text(o.get("text", "")))
                            for o in outputs)
        source = text(cell.get("source"))
        if re.search(r"(?mi)^\s*#\s*TODO\b", source):
            todo_cells.append(number)
        try:
            # Parser warnings can include a verbatim line of notebook text.
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                tree = ast.parse(source)
        except (SyntaxError, ValueError, RecursionError):
            unparsed += 1
            continue
        if saved_pending:
            pending.update(n.func.id for n in ast.walk(tree)
                           if isinstance(n, ast.Call) and isinstance(n.func, ast.Name))
        for fn in tree.body:
            if isinstance(fn, (ast.FunctionDef, ast.AsyncFunctionDef)) and fn.name in names:
                functions[fn.name] = (number, fn)

    if not code_count:
        raise ValueError
    lines = [f"Week {week:02d} | Offline inspection of saved cells only",
             f"Cells with recorded execution counts {recorded}/{code_count} | "
             f"Saved error outputs {errors} | Unparsed code cells {unparsed}",
             "Heuristics only. Saved results can be stale. No pass or mastery is inferred."]
    for name in names:
        if name not in functions:
            lines.append(f"Implement {name} | definition missing or unparsed")
            continue
        number, fn = functions[name]
        flags = []
        if number in todo_cells:
            flags.append("TODO marker")
        if placeholder(fn):
            flags.append("possible stub")
        if name in pending:
            flags.append("saved Pending signal")
        detail = ", ".join(flags) or "no starter flags detected"
        lines.append(f"Implement {signature(fn)} | cell {number} | {detail}")
    if todo_cells:
        lines.append("All TODO cell numbers including extensions | " + ", ".join(map(str, todo_cells)))
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("week", type=int, choices=EXERCISES)
    week = parser.parse_args().week
    path = ROOT / "weeks" / f"week-{week:02d}" / "lab.ipynb"
    try:
        print(inspect_lab(week, json.loads(path.read_text(encoding="utf-8-sig"))))
    except (OSError, ValueError, RecursionError):
        print("Could not inspect the saved notebook. Check its format and location.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
