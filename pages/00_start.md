스마트폰 충전기의 불빛, 공유기의 깜빡임, 밥솥의 취사 표시등. 우리 주변의 작은 불빛은 대부분 프로그램이 켜고 끕니다. 첫 시간에는 보드에 붙어 있는 LED를 내 코드로 깜빡여 봅니다.

**핵심 개념: 입력, 처리, 출력.** 센서를 읽는 보드와 기록하는 PC의 역할을 구분합니다.

## 준비물

- Arduino UNO R3 또는 호환 보드
- USB 데이터 케이블
- Arduino IDE가 설치된 PC

## 흐름 살펴보기

![처음 만나는 아두이노 개념 그림](../assets/00_start.png)

## 어떻게 되는 걸까

아두이노 프로그램은 두 부분으로 되어 있습니다. `setup()`은 전원을 켜거나 리셋 버튼을 눌렀을 때 한 번 실행되고, `loop()`는 전원이 꺼질 때까지 되풀이됩니다. 센서를 읽고 판단하는 일은 보드가 하고, 값을 모아 파일로 남기는 일은 PC의 Python이 맡습니다. 이 책의 모든 실습이 이 역할 나눔을 따릅니다.

## 코드

```cpp
/* 처음 만나는 아두이노
   보드에 붙어 있는 LED 를 1초 켜고 1초 끕니다. 배선이 필요 없습니다. */
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);     // 전원을 켜면 한 번만 실행
}

void loop() {                       // 계속 되풀이
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);                      // 1000ms = 1초
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}
```

[스케치 파일 00_start.ino](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/00_start/00_start.ino)

### 핵심 줄 읽기

| 코드 | 뜻 |
| --- | --- |
| `pinMode(LED_BUILTIN, OUTPUT)` | 13번 핀에 연결된 내장 LED를 출력으로 쓰겠다고 알립니다 |
| `digitalWrite(LED_BUILTIN, HIGH)` | LED를 켭니다 |
| `delay(1000)` | 1000ms, 곧 1초 동안 아무 일도 하지 않고 기다립니다 |

## 실행하고 관찰하기

관찰 조건: 정상, 경계, 오류

- 업로드가 끝나면 내장 LED가 1초 간격으로 켜지고 꺼집니다
- `delay`를 10으로 줄이면 너무 빨라 계속 켜진 것처럼 보입니다
- 케이블을 뽑았다 다시 꽂아도 PC 없이 같은 프로그램이 실행됩니다

## 잘 안 될 때

| 증상 | 먼저 확인할 것 |
| --- | --- |
| 포트 목록이 비어 있다 | 충전 전용 케이블이 아닌지, 드라이버가 설치되었는지 |
| 업로드가 중간에 멈춘다 | 도구 메뉴의 보드가 Arduino Uno인지, 포트가 맞는지 |

## 퀴즈

1. 입력·처리·출력의 예를 각각 말해 보세요.
2. setup과 loop는 어떻게 다르게 실행되나요?
3. 정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.

## 프로그래밍 문제

LED가 0.2초 켜지고 0.8초 꺼지도록 바꾸세요. 바꾸기 전에 결과를 먼저 예상하고, 바꾼 줄과 결과를 활동지에 적으세요.

## 함께 쓰는 자료

- [학생 활동지](../worksheets/00_start.md)
- [01차시 활동지](../worksheets/session-01.md)
- [정답과 해설](../answers/00_start.md)
- [수업 PPT](https://github.com/nabilera1/ArduinoforStudent/blob/main/slides/00_start.pptx)
- [참고 문서](https://docs.arduino.cc/built-in-examples)
