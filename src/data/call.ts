// A sample call. The voices are synthetic (Inworld TTS-2); the timings and the waveform were measured from src/assets/call.m4a.
export const length = 22.45;

export const lines: { who: 'Caller' | 'Agent'; text: string; start: number; end: number; did?: string }[] = [
  { who: 'Caller', start: 0.38, end: 5.68, text: 'Hi, um, I’ve got a ride tomorrow at one. Is there any way I could push that to three?' },
  { who: 'Agent', start: 6.08, end: 7.02, text: 'Sure, let me check.' },
  { who: 'Agent', start: 8.22, end: 11.3, text: 'Okay, so I’ve got you down for one, and three is open. Want me to move you?', did: 'Checked the schedule' },
  { who: 'Caller', start: 11.76, end: 15.07, text: 'Oh, great. Yes, please.' },
  { who: 'Agent', start: 16.07, end: 18.69, text: 'Done! Your driver will be there at three tomorrow. Anything else?', did: 'Moved the pickup' },
  { who: 'Caller', start: 19.11, end: 21.83, text: 'Nope, that’s it. Thanks so much!', did: 'Tagged the call as resolved' },
];

/** Loudness from 0 to 99 along the call, negative while the caller speaks. */
export const wave = [0,0,0,-1,-43,-79,-76,-40,-20,-17,-57,-96,-66,-39,-7,-2,-1,-5,-6,-4,-1,-1,-29,-46,-43,-61,-84,-89,-93,-83,-36,-67,-99,-99,-84,-53,-58,-48,-27,-17,-11,-6,-2,-1,-1,-25,-62,-61,-61,-64,-78,-38,-50,-49,-39,-65,-30,-41,-54,-64,-25,-1,0,0,2,26,60,70,26,63,88,41,74,46,12,4,0,0,0,0,0,0,0,0,0,0,0,25,67,91,48,79,72,71,63,78,86,70,61,65,68,38,13,37,80,54,74,62,79,70,62,48,39,11,69,72,99,99,87,75,53,1,0,0,0,-14,-40,-36,-27,-17,-10,-6,-2,-20,-54,-62,-43,-14,-25,-41,-68,-85,-79,-43,-20,-25,-14,-5,-14,-37,-96,-98,-47,-26,-9,-84,-87,-72,-47,-23,-23,-6,0,0,0,0,0,0,0,0,0,16,95,60,73,8,2,87,79,94,59,87,57,75,99,53,36,82,89,63,47,34,2,85,99,77,76,64,30,25,2,0,0,-1,-70,-99,-35,-99,-27,-99,-91,-33,-11,-12,-8,-1,-1,-1,-20,-25,-94,-31,-87,-3,-19,-17,-90,-92,-87,-88,-91,-80,-35,-16,0,0,0,0,0,0];
