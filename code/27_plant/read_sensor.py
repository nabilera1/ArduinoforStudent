"""화분 수분 상태 안내: 시리얼 값을 CSV 로 기록합니다.

실행: py read_sensor.py --port COM3 --seconds 30
먼저 pyserial 을 설치합니다: py -m pip install -r requirements.txt
"""
import argparse
import csv
import math
import time

COLUMNS = ["raw", "relative_index", "needs_check"]


def parse_line(line):
    """한 줄을 숫자 목록으로 바꾼다. 믿을 수 없는 줄이면 None 을 돌려준다."""
    parts = line.strip().split(",")
    if len(parts) != len(COLUMNS):          # 열의 개수가 다름
        return None
    try:
        values = [float(item) for item in parts]
    except ValueError:                      # ERROR, TIMEOUT, 빈 값
        return None
    if not all(math.isfinite(v) for v in values):   # nan, inf
        return None
    return values


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", required=True, help="예: COM3")
    parser.add_argument("--out", default="27_plant.csv")
    parser.add_argument("--seconds", type=float, default=30)
    args = parser.parse_args()

    import serial                           # 실제로 기록할 때만 필요

    # "x" 는 같은 이름의 파일이 있으면 멈춘다. 앞의 기록을 지키기 위해서다.
    with serial.Serial(args.port, 9600, timeout=3) as ser, open(args.out, "x", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["time_s"] + COLUMNS)
        time.sleep(2)                       # 포트를 열면 UNO 가 다시 시작한다
        ser.reset_input_buffer()
        ser.readline()                      # 잘렸을 수 있는 첫 줄은 버린다
        start = time.time()
        saved = skipped = 0
        while time.time() - start < args.seconds:
            line = ser.readline().decode("utf-8", errors="replace")
            values = parse_line(line)
            if values is None:
                skipped += 1
                print("건너뜀:", line.strip() or "(응답 없음)")
                continue
            writer.writerow([round(time.time() - start, 2)] + values)
            saved += 1
            print(values)
    print(f"{args.out} 에 {saved}개 기록, {skipped}개 건너뜀")


if __name__ == "__main__":
    main()
