## TTP223 터치 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/17_touch.md)

### 퀴즈

1. **손을 떼도 켜져 있다면 고장인가요?**  
   토글 모드로 설정된 제품일 수 있습니다.
2. **모듈에 물을 묻혀도 되나요?**  
   물은 회로와 감지 조건에 영향을 주므로 건조하게 실습합니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

활동지 3번: `0`처럼 출력된 한 줄의 열은 차례로 `state`이며, 뜻과 단위는 핀 상태 LOW=0 / HIGH=1입니다.

### 프로그래밍 문제

HIGH일 때 내장 LED를 켜세요.

바뀌거나 더해진 줄입니다. 나머지는 그대로 둡니다.

```cpp
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, state);
```

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/17_touch/analyze.py)가 `state` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 0.0, 최댓값 1.0
```
