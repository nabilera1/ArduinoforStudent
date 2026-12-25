센서는 값을 계속 보내지만 시리얼 모니터를 닫으면 사라집니다. Python으로 받아 CSV 파일에 남기고, 믿을 수 없는 값을 걸러 냅니다. 보드가 없어도 모의 데이터로 분석을 먼저 배울 수 있습니다.

**핵심 개념: 문자열에서 유효한 숫자로.** 열 수와 오류값을 확인한 뒤 CSV로 기록합니다.

## 준비물

- Python 3.10 이상이 설치된 PC
- pyserial(실제 기록할 때)
- 1장의 가변저항 회로(실제 기록할 때)

## 흐름 살펴보기

![Python 데이터 기록 개념 그림](../assets/25_python.png)

## 어떻게 되는 걸까

보드가 보내는 것은 숫자가 아니라 글자입니다. `"512"`를 512로 바꾸려면 `float`을 씁니다. 그런데 `ERROR`는 바꿀 수 없어 예외가 나고, `nan`은 **바뀌기는 하지만 수가 아닙니다.** 그래서 세 가지를 차례로 검사합니다. 열의 개수가 맞는가, 모두 숫자로 바뀌는가, 모두 유한한 값인가. 하나라도 어긋나면 그 줄을 버리고, 버렸다는 사실을 화면에 남깁니다.

## 코드

```python
COLUMNS = ["raw"]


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
```

전체 기록기: [read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/25_python/read_sensor.py)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `line.strip().split(",")` | 줄바꿈을 떼고 쉼표로 나눕니다 |
| `float(item)` | 글자를 소수로 바꿉니다. 실패하면 ValueError가 납니다 |
| `math.isfinite(v)` | nan과 inf를 걸러 냅니다 |

## 실행하고 관찰하기

관찰 조건: 정상, 경계, 오류

- 정상: `512`는 512.0으로 기록됩니다
- 경계: `0`과 `1023`도 올바른 값이므로 기록됩니다
- 오류: `ERROR`, `nan`, 빈 줄, 열이 많은 줄은 기록되지 않습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/25_python` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 25_python.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/25_python.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/25_python/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/25_python/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 포트를 열 수 없다 | 시리얼 모니터를 닫았는지. 한 포트는 한 프로그램만 씁니다 |
| 파일이 이미 있다고 나온다 | 앞의 기록을 지키기 위한 동작입니다. --out에 새 이름 주기 |

## 퀴즈

1. 문자열을 숫자로 바꾸는 이유는 무엇인가요?
2. NaN을 따로 검사하는 이유는 무엇인가요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

유효한 raw 값의 평균을 계산하세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/25_python.md)
- [02차시 활동지](../worksheets/session-02.md)
- [정답과 해설](../answers/25_python.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/25_python.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
