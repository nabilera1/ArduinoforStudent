/* DHT11 온습도
   라이브러리: DHT sensor library (Adafruit), Adafruit Unified Sensor */
#include <DHT.h>

const int DHT_PIN = 2;
DHT dht(DHT_PIN, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  delay(2000);                             // 센서가 새 값을 준비할 시간
  float h = dht.readHumidity();
  float t = dht.readTemperature();         // 섭씨

  if (isnan(t) || isnan(h)) {              // 읽기 실패
    Serial.println("ERROR");
    return;                                // 이번 loop 를 여기서 끝낸다
  }
  Serial.print(t, 2);
  Serial.print(',');
  Serial.println(h, 2);
}
