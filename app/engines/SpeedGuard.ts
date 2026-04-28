import * as Location from "expo-location";
import { Accuracy } from "expo-location";
import * as Speech from "expo-speech";
import { useLumoStore } from "../store/useLumoStore";

let speedSubscription = null;

export async function initSpeedGuard() {
  console.log("SpeedGuard: Initializing...");

  // Request permissions
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    console.log("SpeedGuard: Location permission denied.");
    return;
  }

  // Start watching speed
  speedSubscription = await Location.watchPositionAsync(
    {
      accuracy: Accuracy.Balanced,
      timeInterval: 2000, // every 2 seconds
      distanceInterval: 0,
    },
    (location) => {
      const speedMS = location.coords.speed ?? 0; // meters per second
      const speedMPH = speedMS * 2.237; // convert to mph

      handleSpeedUpdate(speedMPH);
    }
  );
}

function handleSpeedUpdate(speedMPH: number) {
  const { mode, setMode } = useLumoStore.getState();

  // Enter HANDS_FREE mode
  if (speedMPH > 10 && mode !== "HANDS_FREE") {
    console.log(`SpeedGuard: Speed ${speedMPH.toFixed(1)} mph → HANDS_FREE`);

    setMode("HANDS_FREE");

    Speech.speak(
      "Hands-free mode activated. I’ll keep things simple while you're moving."
    );
  }

  // Return to NORMAL mode
  if (speedMPH <= 10 && mode === "HANDS_FREE") {
    console.log(`SpeedGuard: Speed ${speedMPH.toFixed(1)} mph → NORMAL`);

    setMode("NORMAL");

    Speech.speak("You're back under ten miles per hour. Normal mode restored.");
  }
}

export function stopSpeedGuard() {
  if (speedSubscription) {
    speedSubscription.remove();
    speedSubscription = null;
  }
}
