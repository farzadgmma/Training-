"""Unit tests for the Dataset Inspector."""

import tempfile
import unittest
from pathlib import Path

from dataset_inspector import inspect_csv


class DatasetInspectorTests(unittest.TestCase):
    def write_csv(self, directory: str, content: str) -> Path:
        path = Path(directory) / "input.csv"
        path.write_text(content, encoding="utf-8")
        return path

    def test_counts_rows_columns_and_missing_values(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = self.write_csv(
                directory,
                "name,age,score\nSara,17,18.5\nAli,,16\n",
            )
            report = inspect_csv(path)

        self.assertEqual(report["rows"], 2)
        self.assertEqual(len(report["columns"]), 3)
        self.assertEqual(report["columns"]["age"]["missing"], 1)
        self.assertEqual(report["columns"]["score"]["numeric"], 2)

    def test_infers_numeric_and_text_columns(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = self.write_csv(
                directory,
                "city,score\nTehran,18.5\nShiraz,20\n",
            )
            report = inspect_csv(path)

        self.assertEqual(report["columns"]["score"]["inferred_type"], "numeric")
        self.assertEqual(report["columns"]["city"]["inferred_type"], "text")

    def test_mixed_column_is_not_reported_as_numeric(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = self.write_csv(directory, "score\n18\nunknown\n")
            report = inspect_csv(path)

        self.assertEqual(report["columns"]["score"]["inferred_type"], "text/mixed")

    def test_duplicate_header_is_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = self.write_csv(directory, "name,name\nSara,Ali\n")
            with self.assertRaises(ValueError):
                inspect_csv(path)

    def test_empty_header_is_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            path = self.write_csv(directory, ",score\nSara,18\n")
            with self.assertRaises(ValueError):
                inspect_csv(path)


if __name__ == "__main__":
    unittest.main()
