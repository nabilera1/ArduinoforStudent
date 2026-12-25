/* pH 센서 SEN0161-V2 (전용)
   라이브러리: DFRobot_PH. 시리얼 모니터에서 보정한 뒤 읽습니다. */
#include <EEPROM.h>
#include "DFRobot_PH.h"

const int PH_PIN = A1;
const float ADC_REF_MV = 5000.0;          // 보드의 실제 5V 를 재어 고치면 더 좋다
float temperature = 25.0;                 // 가정한 용액 온도(°C)
DFRobot_PH ph;

void setup() {
  Serial.begin(9600);
  ph.begin();                             // 저장된 보정값 불러오기
}

void loop() {
  float voltage = analogRead(PH_PIN) * ADC_REF_MV / 1024.0;   // mV
  Serial.println(ph.readPH(voltage, temperature), 2);
  ph.calibration(voltage, temperature);   // enterph, calph, exitph 명령 처리
  delay(1000);
}
