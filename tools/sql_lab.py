"""Run a trusted weekly starter.sql against a fresh in-memory SQLite database."""
import argparse
from contextlib import closing
from pathlib import Path
import sqlite3

ROOT = Path(__file__).resolve().parents[1]


def statements(script):
    # Let SQLite handle quoted semicolons, multiline statements and comments.
    start = 0
    for end, char in enumerate(script, 1):
        if char == ";" and sqlite3.complete_statement(script[start:end]):
            yield script[start:end]
            start = end
    tail = script[start:].strip()
    if tail:
        yield tail


def execute(script):
    result = None
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("PRAGMA foreign_keys=ON")
        for sql in statements(script):
            cursor = db.execute(sql)
            if cursor.description:
                result = [item[0] for item in cursor.description], cursor.fetchall()
    if result is None:
        raise ValueError("Include a SELECT at the end of the exercise to see its result")
    return result


def show(headers, rows):
    data = [["NULL" if v is None else str(v) for v in row] for row in rows]
    widths = [max(map(len, column)) for column in zip(headers, *data)]
    def line(values):
        return " | ".join(val.ljust(width) for val, width in zip(values, widths))
    print(line(headers))
    print("-+-".join("-" * width for width in widths))
    for row in data:
        print(line(row))
    print(f"{len(rows)} row(s)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("week", type=lambda s: s.upper().removeprefix("W").zfill(2), choices=["12","14","14A","23","24","24A","26","43"])
    week = parser.parse_args().week
    path = ROOT / "weeks" / f"week-{week}" / "starter.sql"
    if not path.is_file():
        available = sorted((ROOT / "weeks").glob("week-*/starter.sql"))
        choices = ", ".join(p.parent.name.split("-")[-1] for p in available)
        parser.error(f"No SQL starter for week {week}. Available weeks: {choices or 'none'}")
    try:
        headers, rows = execute(path.read_text(encoding="utf-8-sig"))
    except (OSError, ValueError, sqlite3.Error) as error:
        parser.error(str(error))
    print(f"Week {week} / starter.sql")
    show(headers, rows)


if __name__ == "__main__":
    main()
