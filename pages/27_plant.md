13장의 센서로 "물 줄 때가 되었는지 살펴보세요"라고 알려 주는 장치를 만듭니다. 물을 자동으로 주지는 않습니다. 결정은 사람이 합니다.

**핵심 개념: 두 기준값과 상대 지수.** 같은 흙의 건조·습윤 기준으로 상대 지수를 만들고 확인이 필요하면 내장 LED를 켭니다.

## 준비물

- UNO R3
- 점퍼선
- 5V 호환 토양 수분 모듈
- 같은 흙을 담은 화분

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![화분 수분 상태 안내 핀 연결도](../assets/27_plant.png)

| 보드 | 부품 |
| --- | --- |
| UNO 5V | 5V 호환 수분 모듈 VCC |
| UNO GND | 모듈 GND |
| UNO A0 | 모듈 AO |
| LED_BUILTIN | UNO 내장 LED (추가 배선 없음) |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

원시값은 센서마다 달라 그대로 쓰기 어렵습니다. 마른 흙에서 잰 값을 0, 젖은 흙에서 잰 값을 100으로 놓고 그 사이의 위치를 계산하면 비교하기 쉬운 **상대 지수**가 됩니다. 젖을수록 원시값이 작아지는 센서에서도 이 식은 그대로 맞습니다. 분자와 분모의 부호가 함께 바뀌기 때문입니다.

> **꼭 확인하세요.** 이 값은 토양의 실제 수분 함량 %가 아닙니다. 자동 급수 펌프를 연결하지 않고 사람이 확인하는 안내 장치입니다. 저항식 센서는 짧게 측정하고 전원을 끄며 보드는 젖지 않게 합니다.

## 코드

```cpp
/* 화분 수분 상태 안내
   같은 흙에서 잰 두 기준값으로 상대 지수를 만듭니다. 수분 함량 % 가 아닙니다. */
const int SENSOR_PIN = A0;
const int DRY_RAW = 800;                  // 마른 흙에서 직접 잰 값으로 바꾼다
const int WET_RAW = 400;                  // 젖은 흙에서 직접 잰 값으로 바꾼다
const float CHECK_BELOW = 30.0;

void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  if (DRY_RAW == WET_RAW) {               // 0 으로 나누게 되므로 멈춘다
    Serial.println("ERROR");
    delay(1000);
    return;
  }
  int raw = analogRead(SENSOR_PIN);
  float relative = 100.0 * (raw - DRY_RAW) / (WET_RAW - DRY_RAW);
  relative = constrain(relative, 0.0, 100.0);
  bool needsCheck = relative < CHECK_BELOW;
  digitalWrite(LED_BUILTIN, needsCheck ? HIGH : LOW);

  Serial.print(raw);
  Serial.print(',');
  Serial.print(relative, 1);
  Serial.print(',');
  Serial.println(needsCheck ? 1 : 0);
  delay(1000);
}
```

[스케치 파일 27_plant.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/27_plant/27_plant.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `100.0 * (raw - DRY_RAW) / (WET_RAW - DRY_RAW)` | 마른 기준에서 얼마나 왔는지를 0–100으로 나타냅니다 |
| `constrain(relative, 0.0, 100.0)` | 기준을 벗어난 값을 0과 100 안으로 맞춥니다 |
| `relative < CHECK_BELOW` | 30보다 작으면 확인이 필요하다고 봅니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **ADC 원시값, 상대 지수(0–100), 확인 필요 1** 입니다.

```text
760,10.0,1
500,75.0,0
```

관찰 조건: 건조, 중간, 습윤

- 정상: 젖은 흙에서는 LED가 꺼져 있습니다
- 경계: 지수가 30 근처일 때 켜졌다 꺼졌다 할 수 있습니다. 26장의 방법으로 고쳐 보세요
- 오류: 두 기준값이 같으면 `ERROR`를 출력하고 계산하지 않습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/27_plant` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 27_plant.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/27_plant.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/27_plant/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/27_plant/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 항상 0 또는 100이다 | DRY_RAW와 WET_RAW를 내 센서로 잰 값으로 바꾸었는지 |
| 젖었는데 LED가 켜진다 | 두 기준값을 서로 바꿔 적지 않았는지 |

## 퀴즈

1. 건조값과 습윤값이 같으면 무엇이 문제인가요?
2. 상대 지수 50은 실제 수분 함량 50%인가요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

점검 알림 기준을 상대 지수 30 미만에서 40 미만으로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/27_plant.md)
- [28차시 활동지](../worksheets/session-28.md)
- [정답과 해설](../answers/27_plant.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/27_plant.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
