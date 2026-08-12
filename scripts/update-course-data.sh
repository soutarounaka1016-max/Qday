#!/usr/bin/env bash
set -euo pipefail

project_dir="$(cd "$(dirname "$0")/.." && pwd)"
temp_dir="$(mktemp -d)"
trap 'rm -rf "$temp_dir"' EXIT

curl -L --fail --silent --show-error \
  -o "$temp_dir/front.pdf" \
  "https://www.artsci.kyushu-u.ac.jp/campus_life/pdf/2026z_jikan_tableB_20260616.pdf"
curl -L --fail --silent --show-error \
  -o "$temp_dir/back.pdf" \
  "https://www.artsci.kyushu-u.ac.jp/campus_life/pdf/2026k_jikan_tableB_20260401.pdf"
curl -L --fail --silent --show-error \
  -o "$temp_dir/a.pdf" \
  "https://www.artsci.kyushu-u.ac.jp/campus_life/pdf/2026_jikan_tableA_20260414.pdf"

pdftotext -layout "$temp_dir/front.pdf" "$temp_dir/front.txt"
pdftotext -layout "$temp_dir/back.pdf" "$temp_dir/back.txt"
pdftotext -tsv "$temp_dir/a.pdf" "$temp_dir/a.tsv"
python3 "$project_dir/scripts/extract_courses.py" \
  --front "$temp_dir/front.txt" \
  --back "$temp_dir/back.txt" \
  --a "$temp_dir/a.tsv" \
  --output "$project_dir/courses-data.js"
