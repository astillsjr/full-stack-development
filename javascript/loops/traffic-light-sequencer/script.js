const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};

function runSequence(config, cycles) {
  if (config.phases.length === 0) {
    console.log("No phases found");
    return;
  } else if (config.fault) {
    console.log("Faulted phase!");
    return;
  }

  let currentCycle = 1;

  while (currentCycle <= cycles) {
    for (let i = 0; i < config.phases.length; i++) {
      const phase = config.phases[i];

      if (phase.duration <= 0) {
        console.log("Invalid phase detected");
      } else {
        console.log(`Switching to ${phase.color} for ${phase.duration} s`);
      }
    }

    currentCycle++;
  }
}

function generateTimeline(config, cycles) {
  const timestamps = [];
  let cumulativeTimeElapsed = 0;

  let currentCycle = 1;

  while (currentCycle <= cycles) {
    for (const phase of config.phases){
      cumulativeTimeElapsed += phase.duration;
      timestamps.push(cumulativeTimeElapsed);
    }

    currentCycle++;
  }

  return timestamps;
}