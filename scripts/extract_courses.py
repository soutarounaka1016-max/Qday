#!/usr/bin/env python3
"""Extract Qday's 2026 engineering first-year course candidates from Kyushu U B tables.

The PDFs are converted with ``pdftotext -layout`` before this script is run.  The
generated JavaScript is intentionally committed so GitHub Pages works offline and
does not depend on the university site being available at runtime.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
import unicodedata
from pathlib import Path


TARGET_CLASSES = [
    "S1-14", "S1-15", "S1-16", "S1-17", "S1-18", "S1-19", "S1-20",
    "S1-21(1)", "S1-21(2)", "S1-22", "S1-23", "S1-24", "S1-25",
    "S1-26", "S1-27",
]
TERMS = "前期|春学期|夏学期|後期|秋学期|冬学期"
DAYS = "月|火|水|木|金"
DAY_ORDER = ["月", "火", "水", "木", "金"]


def clean(value: str) -> str:
    value = unicodedata.normalize("NFKC", value)
    return re.sub(r"\s+", " ", value).strip().replace("‒", "-").replace("−", "-")


def expand_s1_classes(raw: str) -> list[str]:
    """Expand compact B-table class notation and return Qday target classes."""
    raw = clean(raw).replace("~", "～").replace(",", "、")
    found: set[str] = set()
    # Each S1- prefix owns the following comma-separated numeric sequence until
    # another faculty/class prefix or a non-class word begins.
    for match in re.finditer(r"S1-([0-9()～、]+)", raw):
        sequence = match.group(1)
        for token in sequence.split("、"):
            token = token.strip()
            if not token:
                continue
            range_match = re.fullmatch(r"(\d+)～(\d+)(\([12]\))?", token)
            if range_match:
                start, end = int(range_match.group(1)), int(range_match.group(2))
                end_suffix = range_match.group(3)
                for number in range(start, end + 1):
                    if number == 21:
                        if number == end and end_suffix:
                            found.add(f"S1-21{end_suffix}")
                        else:
                            found.update({"S1-21(1)", "S1-21(2)"})
                    else:
                        found.add(f"S1-{number}")
                continue
            single = re.fullmatch(r"(\d+)(\([12]\))?", token)
            if not single:
                continue
            number, suffix = int(single.group(1)), single.group(2)
            if number == 21 and not suffix:
                found.update({"S1-21(1)", "S1-21(2)"})
            else:
                found.add(f"S1-{number}{suffix or ''}")
    return [class_name for class_name in TARGET_CLASSES if class_name in found]


def split_prefix(prefix: str) -> tuple[str, str] | None:
    prefix = clean(prefix)
    category_match = re.match(r"(【[^】]+】\s*(?:専門基礎系|教養系|リメディアル系)?)\s*(.*)", prefix)
    if not category_match:
        return None
    category = clean(category_match.group(1))
    name = clean(category_match.group(2))
    return (category, name) if name else None


def split_tail(tail: str) -> tuple[str, str, str, str]:
    parts = [clean(part) for part in re.split(r"\s{2,}", tail.strip()) if clean(part)]
    room = "公式資料に未記載"
    application = ""
    teacher = "公式資料に未記載"
    note = ""
    if not parts:
        return room, application, teacher, note

    room_pattern = re.compile(r"^(?:\d{3,4}(?:→\d{3,4})?|遠隔(?:/\d+)?|実験室|製図室|体育館|講義室|演習室|グラウンド|テニスコート|多目的グラウンド|伊都|病院|-|―|ー|未定)")
    if room_pattern.match(parts[0]):
        room = parts.pop(0)
    if parts and parts[0] in {"○", "〇", "●", "※"}:
        application = parts.pop(0).replace("〇", "○")
    if parts:
        teacher = parts.pop(0)
    if parts:
        note = " / ".join(parts)
    return room, application, teacher, note


def classify(category: str, application: str, note: str) -> str:
    combined = f"{category} {note}"
    if "クラス割" in combined or "履修登録不可" in combined or "言語文化" in category:
        return "本人確認"
    if application in {"○", "●", "※"}:
        return "事前申請"
    if any(label in category for label in ("文D", "理D")) and "専門基礎系" not in category:
        return "選択候補"
    if any(label in category for label in ("総合", "多言語", "言語文化")):
        return "選択候補"
    return "指定候補"


def parse_a_slots(path: Path) -> dict[str, set[tuple[str, str, int]]]:
    """Read pdftotext TSV coordinates and find non-empty A-table cells."""
    words: list[dict] = []
    with path.open(encoding="utf-8") as handle:
        for row in csv.DictReader(handle, delimiter="\t"):
            if row.get("level") != "5" or row.get("text", "").startswith("###"):
                continue
            try:
                words.append({
                    "page": int(row["page_num"]),
                    "left": float(row["left"]),
                    "top": float(row["top"]),
                    "width": float(row["width"]),
                    "text": clean(row["text"]),
                })
            except (TypeError, ValueError):
                continue

    headers: list[dict] = []
    for word in words:
        match = re.search(r"S1-(\d+)(?:\(([12])\))?", word["text"])
        if not match:
            continue
        number = int(match.group(1))
        suffix = match.group(2)
        class_name = f"S1-{number}{f'({suffix})' if suffix else ''}"
        if class_name in TARGET_CLASSES:
            headers.append({"page": word["page"], "top": word["top"], "className": class_name})

    slots: dict[str, set[tuple[str, str, int]]] = {class_name: set() for class_name in TARGET_CLASSES}
    front_centers = [69.9, 141.4, 213.0, 284.5, 356.0]
    back_centers = [471.2, 542.7, 614.2, 685.7, 758.5]
    for header in headers:
        page_words = [word for word in words if word["page"] == header["page"]]
        later_headers = [item["top"] for item in headers if item["page"] == header["page"] and item["top"] > header["top"] + 1]
        block_end = min(later_headers) if later_headers else 590.0
        block_words = [word for word in page_words if header["top"] + 20 <= word["top"] < block_end]

        period_y: dict[str, dict[int, float]] = {"front": {}, "back": {}}
        for word in block_words:
            if word["text"] not in {"1", "2", "3", "4", "5"}:
                continue
            period = int(word["text"])
            if word["left"] < 45:
                period_y["front"][period] = word["top"]
            elif 400 < word["left"] < 440:
                period_y["back"][period] = word["top"]

        for word in block_words:
            center_x = word["left"] + word["width"] / 2
            if center_x < 405:
                half, centers = "front", front_centers
            elif center_x > 435:
                half, centers = "back", back_centers
            else:
                continue
            if not period_y[half]:
                continue
            period, row_y = min(period_y[half].items(), key=lambda item: abs(word["top"] - item[1]))
            if abs(word["top"] - row_y) > 13:
                continue
            distances = [abs(center_x - center) for center in centers]
            day_index = min(range(5), key=lambda index: distances[index])
            if distances[day_index] > 42:
                continue
            if word["text"] in {"1", "2", "3", "4", "5", "月", "火", "水", "木", "金"}:
                continue
            slots[header["className"]].add((half, DAY_ORDER[day_index], period))
    return slots


def parse_table(path: Path, half: str, a_slots: dict[str, set[tuple[str, str, int]]]) -> list[dict]:
    rows: list[dict] = []
    row_pattern = re.compile(
        rf"^\s*(?:(\d{{8}})\s+)?(.+?)\s{{2,}}({TERMS})\s+({DAYS})\s+([1-5](?:\s*[,，]\s*[1-5])?)\s+(.+?)\s+伊都(?:（センター）|\(センター\))\s*(.*)$"
    )
    for line_number, raw_line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        line = unicodedata.normalize("NFKC", raw_line).replace("金", "金")
        match = row_pattern.match(line)
        if not match:
            continue
        code, prefix, term, day, period_raw, class_raw, tail = match.groups()
        prefix_parts = split_prefix(prefix)
        if not prefix_parts:
            continue
        category, name = prefix_parts
        listed_classes = expand_s1_classes(class_raw)
        # A table is the authoritative timetable frame.  Keep a class only when
        # the B-table course begins in a non-empty A-table slot for that class.
        start_period = int(re.findall(r"[1-5]", period_raw)[0])
        classes = [
            class_name for class_name in listed_classes
            if (half, day, start_period) in a_slots.get(class_name, set())
        ]
        if not classes:
            continue
        room, application, teacher, note = split_tail(tail)
        if application == "○":
            application_label = "Moodle事前申請"
        elif application == "●":
            application_label = "Campusmate-J登録・抽選可能性"
        elif application == "※":
            application_label = "備考確認"
        else:
            application_label = ""
        periods = [int(value) for value in re.findall(r"[1-5]", period_raw)]
        generated_code = code or f"{line_number:04d}"
        note_parts = [part for part in (application_label, note) if part]
        if not code:
            note_parts.append("講義コードは2026年4月1日版B表で未記載")
        rows.append({
            "id": f"{half}-{generated_code}-{line_number:04d}",
            "code": code or "",
            "name": name,
            "category": category,
            "term": term,
            "day": day,
            "period": periods,
            "classes": classes,
            "room": room,
            "teacher": teacher,
            "type": classify(category, application, note),
            "application": application,
            "note": " / ".join(note_parts),
            "sourceHalf": half,
        })
    return rows


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--front", type=Path, required=True)
    parser.add_argument("--back", type=Path, required=True)
    parser.add_argument("--a", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()

    a_slots = parse_a_slots(args.a)
    rows = parse_table(args.front, "front", a_slots) + parse_table(args.back, "back", a_slots)
    # De-duplicate identical rows while preserving separate teacher/class sections.
    unique: dict[tuple, dict] = {}
    for row in rows:
        key = (
            row["code"], row["name"], row["term"], row["day"],
            tuple(row["period"]), tuple(row["classes"]), row["teacher"], row["room"],
        )
        unique[key] = row
    rows = list(unique.values())
    rows.sort(key=lambda row: (row["sourceHalf"], "月火水木金".index(row["day"]), row["period"][0], row["name"], row["teacher"]))

    payload = json.dumps(rows, ensure_ascii=False, separators=(",", ":"))
    args.output.write_text(
        "// Generated from Kyushu University 2026 first-year B tables.\n"
        "// Do not edit manually; run scripts/update-course-data.sh.\n"
        f"window.QDAY_COURSES={payload};\n",
        encoding="utf-8",
    )
    per_half = {half: sum(row["sourceHalf"] == half for row in rows) for half in ("front", "back")}
    per_class = {class_name: sum(class_name in row["classes"] for row in rows) for class_name in TARGET_CLASSES}
    print(json.dumps({"total": len(rows), "perHalf": per_half, "perClass": per_class}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
