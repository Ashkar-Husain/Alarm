const minutes = document.querySelector("#minutes");
const ampm = document.querySelector("#ampm");
const hours = document.querySelector("#hours");

//* Hours
let hoursOpt = '<option value="">Hours</option>';
for (let i = 1; i < 13; i++) {
  hoursOpt += `
    <option value="${i}">${i}</option>
    `;
  hours.innerHTML = hoursOpt;
}

//* Minutes
for (let i = 1; i < 61; i++) {
  let option = document.createElement("option");
  option.value = i < 10 ? "0" + i : i;
  option.text = i < 10 ? "0" + i : i;
  minutes.appendChild(option);
}

//* Set Alarm Time
function setAlarm() {
  const hours = document.querySelector("#hours").value.trim();
  const minutes = document.querySelector("#minutes").value.trim();
  const ampm = document.querySelector("#ampm").value.trim();

  if (!hours) {
    alert("Hours is required!");
    return;
  }

  if (!minutes) {
    alert("Minutes is required!");
    return;
  }

  const alarm = {
    id: Date.now(),
    hours,
    minutes,
    ampm,
  };

  //* check if alarm already exists
  const existingAlarm = JSON.parse(localStorage.getItem("alarm"));

  if (existingAlarm) {
    //* update alarm
    localStorage.setItem("alarm", JSON.stringify(alarm));
    alert("Alarm updated successfully ⏰");
    showTime();
  } else {
    // create new alarm
    localStorage.setItem("alarm", JSON.stringify(alarm));
    alert("Alarm set successfully ⏰");
    showTime();
  }
}

function showTime() {
  const existingAlarm = JSON.parse(localStorage.getItem("alarm"));
  return (document.getElementById("alarmTiming").innerHTML =
    existingAlarm.hours +
    " : " +
    existingAlarm.minutes +
    " : " +
    existingAlarm.ampm);
}

showTime();

let alarmTriggered = false;
let speakInterval = null;

function alarmRinging() {
  const alarm = JSON.parse(localStorage.getItem("alarm"));
  if (!alarm || alarmTriggered) return;

  const now = new Date();

  let cHour = now.getHours();
  const cMinute = now.getMinutes();
  const cAmPm = cHour >= 12 ? "PM" : "AM";

  cHour = cHour % 12 || 12; // 12-hour format

  if (
    cHour === Number(alarm.hours) &&
    cMinute === Number(alarm.minutes) &&
    cAmPm === alarm.ampm
  ) {
    alarmTriggered = true;
    startAlarmVoice();
  }
}

//* Alarm Voice
function startAlarmVoice() {
  const startTime = Date.now();

  speakInterval = setInterval(() => {
    alarmRingingNow();

    // stop after 1 minute
    if (Date.now() - startTime >= 60000) {
      stopAlarmVoice();
    }
  }, 5000); // speaks every 5 seconds
}

function stopAlarmVoice() {
  clearInterval(speakInterval);
  speakInterval = null;
  window.speechSynthesis.cancel();
}

function alarmRingingNow() {
  const speech = new SpeechSynthesisUtterance(
    "Subah ho gayi mamu! Alarm is ringing."
  );

  speech.lang = "en-IN";
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
}

setInterval(alarmRinging, 1000);
