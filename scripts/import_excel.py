"""Sync coordinates, shikharbandi flags, and route membership from Excel into JS data.

Usage (run from workspace root or pass --xlsx path):
    python scripts/import_excel.py --xlsx "../Borivali Derasars List updated.xlsx"

Preserves curated Hindi/Gujarati translations and canonical Mulnayak spellings
already present in js/data/temples.js.
"""
import argparse
import re
from pathlib import Path
import openpyxl


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--xlsx", default="../Borivali Derasars List updated.xlsx")
    parser.add_argument("--sheet", default="Borivali Jain Derasars List")
    parser.add_argument("--temples-js", default="js/data/temples.js")
    args = parser.parse_args()

    xlsx_path = Path(args.xlsx)
    temples_path = Path(args.temples_js)

    wb = openpyxl.load_workbook(xlsx_path, data_only=True)
    ws = wb[args.sheet]

    excel_by_id = {}
    for row in ws.iter_rows(values_only=True):
        if isinstance(row[1], int):
            tid = f"T{row[1]:02d}"
            lat_str, lng_str = [p.strip() for p in str(row[8]).split(",")]
            shikhar = str(row[5]).strip().lower() == "yes"
            excel_by_id[tid] = (lat_str, lng_str, "true" if shikhar else "false")

    text = temples_path.read_text(encoding="utf-8")
    updated_count = 0

    def replace_entry(match):
        nonlocal updated_count
        tid = match.group(1)
        if tid not in excel_by_id:
            return match.group(0)
        lat_s, lng_s, sh_s = excel_by_id[tid]
        updated_count += 1
        return f'id: "{tid}", lat: {lat_s}, lng: {lng_s}, shikharbandi: {sh_s},'

    new_text = re.sub(
        r'id:\s*"(T\d+)",\s*lat:\s*[\d.]+,\s*lng:\s*[\d.]+,\s*shikharbandi:\s*(?:true|false),',
        replace_entry,
        text,
    )
    temples_path.write_text(new_text, encoding="utf-8")
    print(f"Synced {updated_count} temple coordinates & shikharbandi flags from {xlsx_path.name}.")


if __name__ == "__main__":
    main()
