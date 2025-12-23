#include <Keypad.h>

// ===== KEYPAD SETUP =====
const byte ROWS = 4;
const byte COLS = 4;

char keys[ROWS][COLS] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

byte rowPins[ROWS] = {9, 8, 7, 6};
byte colPins[COLS] = {5, 4, 3, 2};

Keypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);

// ===== VARIABLES =====
String totalDays = "";
String leaveDays = "";
bool enteringTotal = true;

void setup() {
  Serial.begin(9600);
  Serial.println("Attendance Calculator - By Mayank Kumar");
  Serial.println("Enter TOTAL DAYS then press A");
}

void loop() {
  char key = keypad.getKey();

  if (key) {

    // Number input
    if (key >= '0' && key <= '9') {
      if (enteringTotal) {
        totalDays += key;
        Serial.print(key);
      } else {
        leaveDays += key;
        Serial.print(key);
      }
    }

    // Confirm Total Days
    if (key == 'A') {
      enteringTotal = false;
      Serial.println();
      Serial.print("Total Days = ");
      Serial.println(totalDays);
      Serial.println("Now enter LEAVE DAYS then press B");
    }

    // Confirm Leave Days
    if (key == 'B') {
      Serial.println();
      Serial.print("Leave Days = ");
      Serial.println(leaveDays);

      // Send final data
      Serial.println("DATA_START");
      Serial.println(totalDays);
      Serial.println(leaveDays);
      Serial.println("DATA_END");

      // Reset
      totalDays = "";
      leaveDays = "";
      enteringTotal = true;

      Serial.println("\nReady for next input...");
    }

    // Clear input
    if (key == '*') {
      totalDays = "";
      leaveDays = "";
      enteringTotal = true;
      Serial.println("\nCLEARED");
    }
  }
}
