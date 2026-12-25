8장의 거리 센서와 21장의 부저를 합쳐, 책상 끝에 놓은 물건에 손이 가까워지면 소리로 알려 주는 모형을 만듭니다.

**핵심 개념: 측정 실패와 임계값 판단.** 초음파 거리값이 20cm 미만일 때 작은 피에조 소리를 내는 책상 위 모형을 만듭니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- HC-SR04 초음파 센서
- 작은 수동 피에조 부저

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![책상 위 거리 안내 장치 핀 연결도](../assets/28_distance.png)

| 보드 | 부품 |
| --- | --- |
| UNO 5V | HC-SR04 VCC |
| UNO GND | HC-SR04 GND + 피에조 − |
| UNO D9 | HC-SR04 TRIG |
| UNO D10 | HC-SR04 ECHO |
| UNO D8 | 저전류 수동 피에조 + |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

측정에 실패했을 때 `pulseIn`이 돌려주는 0을 그대로 계산하면 0cm가 됩니다. 그러면 아무것도 없는데 소리가 납니다. 반대로 실패를 "멀다"고 처리하면 실제로 가까운데도 조용합니다. 어느 쪽도 아닌 **모른다**로 구분하는 것이 이 장의 핵심입니다.

> **꼭 확인하세요.** 작은 수동 피에조와 UNO R3 기준입니다. 교실 시연용이며 실제 차량 주차, 보행 보조, 충돌 방지 등 안전 장치로 사용하지 않습니다. 반사 실패를 안전 상태로 해석하지 않습니다.

## 코드

```cpp
/* 책상 위 거리 안내 장치
   20cm 보다 가까우면 짧은 소리를 냅니다. 안전 장치로 쓰지 않습니다. */
const int TRIG_PIN = 9;
const int ECHO_PIN = 10;
const int BUZZER_PIN = 8;
const float ALERT_CM = 20.0;

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  unsigned long us = pulseIn(ECHO_PIN, HIGH, 30000);
  if (us == 0) {                          // 측정 실패는 거리와 구분한다
    Serial.println("TIMEOUT");
  } else {
    float cm = us * 0.0343 / 2.0;
    if (cm < ALERT_CM) tone(BUZZER_PIN, 880, 80);
    Serial.println(cm, 2);
  }
  delay(200);
}
```

[스케치 파일 28_distance.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/28_distance/28_distance.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `if (us == 0)` | 실패를 거리 계산보다 먼저 확인합니다 |
| `if (cm < ALERT_CM)` | 기준보다 가까울 때만 소리를 냅니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **cm** 입니다.

```text
10.12
25.40
```

관찰 조건: 10cm, 20cm, 반사 없음

- 정상: 10cm에서는 소리가 나고 30cm에서는 나지 않습니다
- 경계: 20cm 근처에서 언제 소리가 나는지 다섯 번 재어 봅니다
- 오류: 반사가 없으면 `TIMEOUT`이 나오고 소리는 나지 않습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/28_distance` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 28_distance.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/28_distance.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/28_distance/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/28_distance/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 소리는 나는데 거리가 이상하다 | 센서 앞에 전선이나 부저가 놓이지 않았는지 |
| 화면에 20.00인데 소리가 난다 | 실제 값은 19.997처럼 20보다 작고, 출력할 때 반올림된 것입니다 |

## 퀴즈

1. 반사 신호가 없을 때 거리 0으로 처리하면 어떤 문제가 생기나요?
2. 부드러운 천에서도 평평한 판과 결과가 같을까요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

안내음을 내는 기준을 20cm 미만에서 15cm 미만으로 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/28_distance.md)
- [29차시 활동지](../worksheets/session-29.md)
- [정답과 해설](../answers/28_distance.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/28_distance.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
