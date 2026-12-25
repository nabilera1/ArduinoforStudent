"""SW-420 진동 모듈: CSV 에서 유효한 값의 개수, 최솟값, 최댓값을 구합니다.

실행: py analyze.py 내기록.csv      (파일을 적지 않으면 모의 데이터를 씁니다)
"""
import csv
import math
import sys
from pathlib import Path

COLUMN = "detected_window"


def summarize(path):
    """(개수, 최솟값, 최댓값). 유효한 값이 하나도 없으면 None."""
    values = []
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            try:
                value = float(row[COLUMN])
            except (TypeError, ValueError):     # 빈 값, ERROR
                continue
            if math.isfinite(value):            # nan, inf 제외
                values.append(value)
    if not values:
        return None
    return len(values), min(values), max(values)


if __name__ == "__main__":
    sample = Path(__file__).resolve().parents[2] / "samples" / "19_vibration.csv"
    result = summarize(sys.argv[1] if len(sys.argv) > 1 else sample)
    if result is None:
        print("유효값 없음")
    else:
        print("개수 {}, 최솟값 {}, 최댓값 {}".format(*result))
