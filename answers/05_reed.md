## 리드 스위치 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/05_reed.md)

### 퀴즈

1. **리드 스위치는 전원 단자가 필요한가요?**  
   이 실습의 2단자 접점은 자체 전원 단자가 없습니다.
2. **자석을 가까이 했을 때 항상 닫히나요?**  
   제품의 접점 형식에 따라 달라 실제 상태를 확인해야 합니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

활동지 3번: `0`처럼 출력된 한 줄의 열은 차례로 `closed`이며, 뜻과 단위는 접점 닫힘 1 / 열림 0입니다.

### 프로그래밍 문제

닫힌 접점일 때 내장 LED를 켜세요.

바뀌거나 더해진 줄입니다. 나머지는 그대로 둡니다.

```cpp
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, closed ? HIGH : LOW);
```

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/05_reed/analyze.py)가 `closed` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 0.0, 최댓값 1.0
```
