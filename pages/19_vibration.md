택배 상자에 "충격 금지"라고 적어도 던졌는지는 알 수 없습니다. 흔들림이 있었는지 기록하는 장치를 만들어 봅니다.

**핵심 개념: 빠른 샘플링과 사건 보존.** 진동에 따른 접점 변화를 비교기가 출력합니다.

## 준비물

- UNO R3
- 점퍼선
- SW-420 진동 모듈

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![SW-420 진동 모듈 핀 연결도](../assets/19_vibration.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D2 | DO / OUT |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

충격은 아주 짧게 지나갑니다. 0.2초마다 한 번씩만 읽으면 그 사이의 진동은 없었던 일이 됩니다. 그래서 100ms 동안 쉬지 않고 읽으면서 한 번이라도 감지되면 `detected`에 기억해 둡니다. **잠깐 있었던 일을 구간이 끝날 때까지 붙잡아 두는** 방법입니다.

> **꼭 확인하세요.** SW-420 모듈의 출력 극성을 먼저 확인하고 ACTIVE_LEVEL을 설정합니다. 출력 1은 한 구간 안에 감지가 있었다는 뜻이며 충격 횟수나 진동 세기는 아닙니다. 폴링 사이의 매우 짧은 펄스는 놓칠 수 있습니다.

## 코드

```cpp
/* SW-420 진동 모듈
   100ms 동안 한 번이라도 감지되면 1 을 출력합니다. */
const int SENSOR_PIN = 2;
const int ACTIVE_LEVEL = HIGH;            // 내 모듈이 흔들릴 때의 값으로 바꾼다
const unsigned long WINDOW_MS = 100;

void setup() {
  Serial.begin(9600);
  pinMode(SENSOR_PIN, INPUT);
}

void loop() {
  bool detected = false;
  unsigned long start = millis();

  while (millis() - start < WINDOW_MS) {
    if (digitalRead(SENSOR_PIN) == ACTIVE_LEVEL) detected = true;   // 한 번이라도 있었는지 기억
  }
  Serial.println(detected ? 1 : 0);
}
```

[스케치 파일 19_vibration.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/19_vibration/19_vibration.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `bool detected = false` | 구간을 시작할 때 기록을 비웁니다 |
| `while (millis() - start < WINDOW_MS)` | 100ms 동안 쉬지 않고 되풀이합니다 |
| `detected = true` | 한 번 참이 되면 구간이 끝날 때까지 바뀌지 않습니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **100ms 구간 내 감지 여부** 입니다.

```text
0
1
```

관찰 조건: 정지, 작은 탭, 연속 탭

- 가만히 두면 0이 이어집니다
- 책상을 살짝 두드리면 1이 나타납니다
- 연달아 두드리면 1이 이어집니다. 두드린 횟수와 1의 개수를 비교합니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/19_vibration` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 19_vibration.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/19_vibration.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/19_vibration/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/19_vibration/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 가만히 있는데 1이다 | 감지할 때 LOW인 모듈입니다. ACTIVE_LEVEL을 LOW로 바꾸기 |
| 두드려도 0이다 | 감도 손잡이를 돌려 보기, 모듈을 책상에 고정했는지 |

## 퀴즈

1. 200ms에 한 번만 읽으면 짧은 진동을 놓칠까요?
2. 1회 출력 1은 물리적 충격 1회를 뜻하나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

관찰 구간을 100ms에서 200ms로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/19_vibration.md)
- [21차시 활동지](../worksheets/session-21.md)
- [정답과 해설](../answers/19_vibration.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/19_vibration.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
