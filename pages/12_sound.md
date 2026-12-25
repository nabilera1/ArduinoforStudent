"조용히 하세요" 대신 교실의 소리 크기를 보여 주면 어떨까요? 마이크 모듈로 소리에 따라 흔들리는 전압을 관찰합니다.

**핵심 개념: 짧은 구간의 최댓값과 최솟값.** 마이크 모듈의 전압 변화를 관찰합니다.

## 준비물

- UNO R3
- 점퍼선
- AO 출력이 있는 마이크 모듈

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![소리 센서 AO 핀 연결도](../assets/12_sound.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| A0 | AO |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

소리는 공기의 떨림이라 전압도 가운데 값을 중심으로 빠르게 오르내립니다. 한 번만 읽으면 우연히 가운데를 지나는 순간일 수 있습니다. 그래서 50ms 동안 되도록 많이 읽어 가장 큰 값과 가장 작은 값의 차이를 구합니다. 차이가 클수록 큰 소리입니다. 이 수는 데시벨(dB)이 아니라 비교용 값입니다.

> **꼭 확인하세요.** 5V 호환 AO 마이크 모듈 기준. 50ms 동안의 최댓값과 최솟값 차를 출력합니다. 녹음이나 보정된 dB 측정이 아닙니다. 출력이 천천히 변하는 엔벌로프 모듈은 데이터시트에 맞게 읽는 방법을 바꾸세요.

## 코드

```cpp
/* 소리 센서 AO
   50ms 동안의 최댓값과 최솟값 차이를 출력합니다. dB 가 아닙니다. */
const int SENSOR_PIN = A0;
const unsigned long WINDOW_MS = 50;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int low = 1023;
  int high = 0;
  unsigned long start = millis();

  while (millis() - start < WINDOW_MS) {   // 짧은 시간 동안 되도록 많이 읽는다
    int raw = analogRead(SENSOR_PIN);
    if (raw < low) low = raw;
    if (raw > high) high = raw;
  }
  Serial.println(high - low);
}
```

[스케치 파일 12_sound.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/12_sound/12_sound.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `millis() - start < WINDOW_MS` | 시작한 뒤 50ms가 지나지 않았으면 계속 되풀이합니다 |
| `if (raw < low) low = raw;` | 지금까지의 최솟값을 갈아 치웁니다 |
| `high - low` | 흔들린 폭 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 진폭 차(0–1023)** 입니다.

```text
12
85
```

관찰 조건: 조용함, 보통 말소리, 손뼉

- 조용하면 작은 수가 이어집니다. 0이 아닐 수 있습니다
- 보통 말소리에서 조금 커집니다
- 손뼉을 치면 한두 줄만 크게 솟습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/12_sound` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 12_sound.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/12_sound.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/12_sound/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/12_sound/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 소리와 상관없이 값이 비슷하다 | AO에 연결했는지, 모듈의 감도 손잡이를 돌려 보기 |
| 손뼉이 기록되지 않을 때가 있다 | 출력하는 동안 지나갔을 수 있습니다. 구간을 늘려 비교하기 |

## 퀴즈

1. 소리 모듈 한 번 읽기로 소리 크기를 충분히 알까요?
2. peak-to-peak를 dB로 표시해도 될까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

측정 구간을 50ms에서 100ms로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/12_sound.md)
- [14차시 활동지](../worksheets/session-14.md)
- [정답과 해설](../answers/12_sound.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/12_sound.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
