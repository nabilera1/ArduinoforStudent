스마트폰 화면은 누르는 힘이 없어도 반응합니다. 손가락이 가까이 오면 달라지는 전기적 성질을 읽기 때문입니다. 움직이는 부품이 없는 버튼을 써 봅니다.

**핵심 개념: 정전용량과 모드.** 정전용량 변화를 이용해 손가락 접촉을 감지합니다.

## 준비물

- UNO R3
- 점퍼선
- TTP223 터치 모듈

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![TTP223 터치 핀 연결도](../assets/17_touch.png)

| 보드 | 부품 |
| --- | --- |
| 5V | VCC |
| GND | GND |
| D2 | DO / OUT |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

두 도체가 가까이 있으면 전기를 조금 담아 둘 수 있습니다(정전용량). 손가락이 닿으면 이 양이 커지고, 모듈이 변화를 알아채 출력을 바꿉니다. 모듈 뒷면의 납땜 자리로 동작 방식을 고릅니다. 누르는 동안만 켜지는 순간형과, 누를 때마다 바뀌는 토글형이 있습니다.

> **꼭 확인하세요.** 출력 모드 설정에 따라 순간형 또는 토글형으로 동작합니다. 모델에 따라 감지 시 LOW 또는 HIGH가 됩니다. 평상시와 감지 시 값을 비교하세요.

## 코드

```cpp
/* TTP223 터치
   손가락이 닿으면 출력이 바뀝니다. */
const int SENSOR_PIN = 2;

void setup() {
  Serial.begin(9600);
  pinMode(SENSOR_PIN, INPUT);
}

void loop() {
  int state = digitalRead(SENSOR_PIN);   // LOW=0, HIGH=1
  Serial.println(state);
  delay(200);
}
```

[스케치 파일 17_touch.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/17_touch/17_touch.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `digitalRead(SENSOR_PIN)` | 모듈이 내보내는 LOW 또는 HIGH를 읽습니다 |
| `Serial.println(state)` | LOW는 0, HIGH는 1로 출력됩니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **핀 상태 LOW=0 / HIGH=1** 입니다.

```text
0
1
```

관찰 조건: 미접촉, 접촉, 손 뗌

- 손을 대지 않은 값을 적습니다
- 손가락을 대면 값이 바뀝니다
- 손을 뗐을 때 돌아오면 순간형, 그대로면 토글형입니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/17_touch` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 17_touch.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/17_touch.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/17_touch/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/17_touch/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 손을 떼도 1이다 | 토글형으로 설정된 제품인지 |
| 저절로 반응한다 | 손이나 전선이 뒷면에 닿아 있지 않은지, 물기가 없는지 |

## 퀴즈

1. 손을 떼도 켜져 있다면 고장인가요?
2. 모듈에 물을 묻혀도 되나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

HIGH일 때 내장 LED를 켜세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/17_touch.md)
- [19차시 활동지](../worksheets/session-19.md)
- [정답과 해설](../answers/17_touch.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/17_touch.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
