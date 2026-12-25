## 버튼 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/03_button.md)

### 퀴즈

1. **INPUT_PULLUP에서 버튼을 누르면 핀은 무엇을 읽나요?**  
   GND와 연결되므로 LOW입니다.
2. **누르지 않을 때 입력이 안정적인 이유는?**  
   내부 풀업 저항이 입력을 HIGH로 유지합니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

활동지 3번: `0`처럼 출력된 한 줄의 열은 차례로 `closed`이며, 뜻과 단위는 접점 닫힘 1 / 열림 0입니다.

### 프로그래밍 문제

누른 상태가 유지되는 동안 내장 LED를 켜세요.

바뀌거나 더해진 줄입니다. 나머지는 그대로 둡니다.

```cpp
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, closed ? HIGH : LOW);
```

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/03_button/analyze.py)가 `closed` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 0.0, 최댓값 1.0
```
