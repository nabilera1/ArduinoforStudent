텔레비전 화면의 수백만 가지 색은 빨강, 초록, 파랑 세 빛을 섞은 것입니다. LED 하나로 색을 만들어 봅니다.

**핵심 개념: 빛의 색 혼합.** 세 색의 PWM을 혼합합니다.

## 준비물

- UNO R3
- 브레드보드와 점퍼선
- 공통 음극 RGB LED
- 330Ω 저항 3개

## 회로 연결

전원을 뽑고 연결합니다. 짝과 핀 이름을 하나씩 확인한 뒤 USB를 꽂으세요.

![RGB LED 핀 연결도](../assets/23_rgb.png)

| 보드 | 부품 |
| --- | --- |
| D9 | 330Ω → R 양극 |
| D10 | 330Ω → G 양극 |
| D11 | 330Ω → B 양극 |
| GND | 공통 음극(가장 긴 다리) |

이 그림은 핀 연결을 나타낸 것이며 브레드보드에 꽂는 위치가 아닙니다.

## 어떻게 되는 걸까

물감은 섞을수록 어두워지지만 빛은 섞을수록 밝아집니다. 세 색을 0–255의 PWM으로 조절하면 여러 색이 나옵니다. 같은 일을 되풀이하지 않도록 세 핀을 한 번에 바꾸는 `setColor` 함수를 만들었습니다. 색마다 저항이 하나씩 필요한 까닭은 색마다 켜지는 전압과 흐르는 전류가 다르기 때문입니다.

> **꼭 확인하세요.** 공통 음극형 기준이며 각 색마다 저항이 하나씩 필요합니다. 다리 배열을 확인하세요. 공통 양극형은 배선과 PWM 값이 달라집니다.

## 코드

```cpp
/* RGB LED (공통 음극형)
   세 색의 밝기를 섞습니다. */
const int R_PIN = 9;
const int G_PIN = 10;
const int B_PIN = 11;

void setColor(int r, int g, int b) {      // 0~255 세 값을 받는 함수
  analogWrite(R_PIN, r);
  analogWrite(G_PIN, g);
  analogWrite(B_PIN, b);
  Serial.print(r);
  Serial.print(',');
  Serial.print(g);
  Serial.print(',');
  Serial.println(b);
}

void setup() {
  Serial.begin(9600);
  pinMode(R_PIN, OUTPUT);
  pinMode(G_PIN, OUTPUT);
  pinMode(B_PIN, OUTPUT);
}

void loop() {
  setColor(255, 80, 0);                   // 주황
  delay(1000);
}
```

[스케치 파일 23_rgb.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/23_rgb/23_rgb.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `void setColor(int r, int g, int b)` | 값 세 개를 받아 일을 하고 돌려주는 값은 없는 함수입니다 |
| `setColor(255, 80, 0)` | 빨강을 가장 밝게, 초록을 조금 섞어 주황을 만듭니다 |

## 실행하고 관찰하기

시리얼 모니터를 9600 baud로 맞춥니다. 출력은 **각 색의 PWM 명령값** 입니다.

```text
255,80,0
0,255,0
```

관찰 조건: 빨강, 초록, 파랑

- 주황색이 켜집니다
- (255, 0, 0), (0, 255, 0), (0, 0, 255)를 차례로 확인합니다
- (255, 255, 255)는 흰색에 가깝지만 부품에 따라 푸르거나 붉습니다

## Python으로 기록하기

시리얼 모니터를 닫고, `code/23_rgb` 폴더에서 실행합니다. COM3은 내 포트로 바꿉니다.

```powershell
py read_sensor.py --port COM3 --seconds 30
py analyze.py 23_rgb.csv
```

보드가 없으면 `py analyze.py`만 실행하세요. 직접 잰 값이 아닌 [모의 데이터](https://github.com/nabilera1/ArduinoforStudent/blob/main/samples/23_rgb.csv)로 분석을 연습합니다.

[read_sensor.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/23_rgb/read_sensor.py) · [analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/23_rgb/analyze.py)

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 색이 거꾸로 나온다 | 공통 양극형인지. 0이 가장 밝게 됩니다 |
| 초록과 파랑이 바뀌었다 | 제품마다 다리 순서가 다릅니다. 한 색씩 켜서 확인하기 |

## 퀴즈

1. 저항 하나를 공통 다리에만 넣어도 같은가요?
2. 공통 양극형에 같은 회로를 쓰나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

초록색만 켜세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/23_rgb.md)
- [25차시 활동지](../worksheets/session-25.md)
- [정답과 해설](../answers/23_rgb.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/23_rgb.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
