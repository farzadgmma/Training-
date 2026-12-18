"""Small CSV quality-inspection tool using only the Python standard library."""

from __future__ import annotations

import csv
import math
import sys
from pathlib import Path
from typing import Any


def inspect_csv(file_path: Path) -> dict[str, Any]:
    """Return row, column and per-column quality statistics for a CSV file."""
    with file_path.open("r", newline="", encoding="utf-8-sig") as stream:
        reader = csv.DictReader(stream)
        fieldnames = reader.fieldnames

        if not fieldnames:
            raise ValueError("CSV file is empty or has no header.")
        if any(not name or not name.strip() for name in fieldnames):
            raise ValueError("CSV header contains an empty column name.")
        if len(fieldnames) != len(set(fieldnames)):
            raise ValueError("CSV header contains duplicate column names.")

        stats: dict[str, dict[str, Any]] = {
            name: {
                "missing": 0,
                "non_empty": 0,
                "numeric": 0,
                "non_numeric": 0,
                "unique_values": set(),
            }
            for name in fieldnames
        }
        row_count = 0
        rows_with_extra_values = 0

        for row in reader:
            row_count += 1
            if None in row:
                rows_with_extra_values += 1

            for name in fieldnames:
                raw_value = row.get(name)
                value = raw_value.strip() if isinstance(raw_value, str) else ""

                if not value:
                    stats[name]["missing"] += 1
                    continue

                stats[name]["non_empty"] += 1
                stats[name]["unique_values"].add(value)

                try:
                    number = float(value)
                except ValueError:
                    stats[name]["non_numeric"] += 1
                else:
                    if math.isfinite(number):
                        stats[name]["numeric"] += 1
                    else:
                        stats[name]["non_numeric"] += 1

    columns: dict[str, dict[str, Any]] = {}
    for name, column_stats in stats.items():
        non_empty = column_stats["non_empty"]
        numeric = column_stats["numeric"]

        if non_empty == 0:
            inferred_type = "empty"
        elif numeric == non_empty:
            inferred_type = "numeric"
        elif numeric == 0:
            inferred_type = "text"
        else:
            inferred_type = "text/mixed"

        columns[name] = {
            "missing": column_stats["missing"],
            "non_empty": non_empty,
            "numeric": numeric,
            "non_numeric": column_stats["non_numeric"],
            "unique": len(column_stats["unique_values"]),
            "inferred_type": inferred_type,
        }

    return {
        "file": str(file_path),
        "rows": row_count,
        "columns": columns,
        "rows_with_extra_values": rows_with_extra_values,
    }


def print_report(report: dict[str, Any]) -> None:
    """Print a readable report to the terminal."""
    print(f"File: {report['file']}")
    print(f"Rows: {report['rows']}")
    print(f"Columns: {len(report['columns'])}")
    print(f"Rows with extra values: {report['rows_with_extra_values']}")
    print()

    for name, stats in report["columns"].items():
        print(f"[{name}]")
        print(f"  inferred type: {stats['inferred_type']}")
        print(f"  missing:      {stats['missing']}")
        print(f"  non-empty:    {stats['non_empty']}")
        print(f"  unique:       {stats['unique']}")
        print(f"  numeric:      {stats['numeric']}")
        print(f"  non-numeric:  {stats['non_numeric']}")


def main() -> int:
    """CLI entry point. Returns an exit status suitable for the OS."""
    if len(sys.argv) > 2:
        print("Usage: python dataset_inspector.py [path-to-file.csv]", file=sys.stderr)
        return 2

    file_path = (
        Path(sys.argv[1])
        if len(sys.argv) == 2
        else Path(__file__).with_name("sample.csv")
    )

    try:
        report = inspect_csv(file_path)
    except (OSError, UnicodeError, csv.Error, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1

    print_report(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
