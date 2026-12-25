로봇 팔의 관절, 주차장 차단기. 원하는 각도까지 움직여 멈추는 모터가 필요합니다. 서보 모터에 목표 각도를 알려 줍니다.

**핵심 개념: 목표 각도와 전원.** 제어 펄스로 축의 목표 각도를 정합니다.

## 준비물

- UNO R3
- 점퍼선
- SG90 서보 모터
- 안정된 외부 5V 전원

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![SG90 서보 모터 핀 연결도](../assets/22_servo.png)

| 보드 | 부품 |
| --- | --- |
| D9 | 서보 신호 |
| 외부 5V + | 서보 전원 + |
| 외부 5V − | 서보 GND + UNO GND |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

서보 안에는 모터와 함께 지금 각도를 재는 가변저항이 들어 있어, 받은 목표와 비교하며 스스로 움직입니다. 움직이기 시작할 때 큰 전류가 필요하므로 보드의 5V에서 끌어 쓰면 보드가 꺼졌다 켜질 수 있습니다. 전원은 따로 주되, **GND는 반드시 함께 연결**해야 신호의 기준이 맞습니다.

> **꼭 확인하세요.** 서보 전원은 충분한 용량의 안정된 외부 5V를 권장합니다. 외부 +를 UNO 5V와 연결하지 말고 GND만 공통으로 연결합니다. 손으로 회전을 막지 마세요.

## 코드

```cpp
/* SG90 서보 모터
   30도, 90도, 150도를 차례로 명령합니다. 서보 전원은 외부 5V 를 씁니다. */
#include <Servo.h>

const int SERVO_PIN = 9;
const int ANGLES[] = {30, 90, 150};
Servo servo;

void setup() {
  Serial.begin(9600);
  servo.attach(SERVO_PIN);
}

void loop() {
  for (int i = 0; i < 3; i++) {
    int angle = ANGLES[i];
    servo.write(angle);                   // 목표 각도 명령
    Serial.println(angle);                // 명령값이며 실제 각도를 잰 것이 아님
    delay(1000);
  }
}
```

[스케치 파일 22_servo.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/22_servo/22_servo.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `const int ANGLES[] = {30, 90, 150}` | 목표 각도를 배열에 담아 둡니다 |
| `servo.write(angle)` | 목표 각도를 명령합니다 |
| `delay(1000)` | 움직일 시간을 줍니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **도 명령값** 입니다.

```text
30
90
```

관찰 조건: 30, 90, 150도

- 30도, 90도, 150도로 1초마다 움직입니다
- 각도기로 실제 각도를 재면 명령값과 조금 다릅니다
- 가벼운 종이 막대를 붙이면 움직임이 잘 보입니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/22_servo` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 22_servo.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/22_servo.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/22_servo/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/22_servo/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 보드가 자꾸 재시작한다 | 외부 전원을 쓰는지, 용량이 충분한지 |
| 떨기만 하고 움직이지 않는다 | 외부 전원의 −와 UNO의 GND가 연결되었는지 |

## 퀴즈

1. 서보를 움직일 때 보드가 재시작하면 무엇을 먼저 볼까요?
2. 외부 전원 +를 UNO 5V에 묶어야 하나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

움직이는 범위를 60–120도로 좁히세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/22_servo.md)
- [24차시 활동지](../worksheets/session-24.md)
- [정답과 해설](../answers/22_servo.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/22_servo.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
