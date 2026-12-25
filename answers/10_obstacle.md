## 적외선 장애물 모듈 정답과 해설

먼저 풀어 본 뒤에 확인하세요. [본문으로 돌아가기](../pages/10_obstacle.md)

### 퀴즈

1. **같은 거리에서 물체 색에 따라 결과가 달라질까요?**  
   반사율이 달라 감지 결과가 달라질 수 있습니다.
2. **DO 값만으로 정확한 cm를 알 수 있나요?**  
   아닙니다. 설정된 임계값을 넘었는지에 대한 상태입니다.
3. **정상·경계·오류 조건 중 하나를 고르고 예상 결과와 근거를 쓰세요.**  
   실제 코드를 근거로 입력·조건·출력이 연결되는 설명을 인정합니다. 오류값을 정상값처럼 해석하면 다시 지도합니다.

활동지 3번: `1`처럼 출력된 한 줄의 열은 차례로 `state`이며, 뜻과 단위는 핀 상태 LOW=0 / HIGH=1입니다.

### 프로그래밍 문제

LOW를 감지 상태 1로 바꾸어 출력하세요.

바뀌거나 더해진 줄입니다. 나머지는 그대로 둡니다.

```cpp
  int detected = (state == LOW);         // LOW 를 감지 1 로 바꾸기
  Serial.println(detected);
```

`detected`라는 이름을 붙이면 1이 감지라는 뜻이 코드에 드러납니다. 내 모듈이 HIGH일 때 감지한다면 `state == HIGH`로 바꿉니다.

### Python 문제

[analyze.py](https://github.com/nabilera1/ArduinoforStudent/blob/main/code/10_obstacle/analyze.py)가 `state` 열의 답입니다. `float`으로 바꾸지 못하는 값은 `except`에서, `nan`은 `math.isfinite`에서 걸러집니다. 모의 데이터의 결과는 다음과 같습니다.

```text
개수 2, 최솟값 0.0, 최댓값 1.0
```
