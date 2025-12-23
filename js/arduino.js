let port;
let reader;
let textDecoder;
let serialBuffer = "";

document.getElementById("connectArduino").addEventListener("click", async () => {
  if (!("serial" in navigator)) {
    alert("Web Serial not supported. Use Chrome or Edge.");
    return;
  }

  try {
    port = await navigator.serial.requestPort();
    await port.open({ baudRate: 9600 });

    textDecoder = new TextDecoderStream();
    port.readable.pipeTo(textDecoder.writable);
    reader = textDecoder.readable.getReader();

    readSerial();
    alert("Arduino Connected!");
  } catch (err) {
    alert("Connection failed");
    console.error(err);
  }
});

async function readSerial() {
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    serialBuffer += value;
    let lines = serialBuffer.split("\n");
    serialBuffer = lines.pop();

    lines.forEach(handleSerialLine);
  }
}

function handleSerialLine(line) {
  line = line.trim();

  if (line.startsWith("TOTAL:")) {
    const num = line.replace("TOTAL:", "");
    document.getElementById("totalDays").value = num;
  }

  if (line.startsWith("LEAVE:")) {
    const num = line.replace("LEAVE:", "");
    document.getElementById("leaveDays").value = num;
  }

  if (line === "CLEAR") {
    document.getElementById("totalDays").value = "";
    document.getElementById("leaveDays").value = "";
  }

  // auto calculate
  if (typeof calculateAttendance === "function") {
    calculateAttendance();
  }
}
