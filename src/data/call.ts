// A sample call. The voices are synthetic; the timings and the waveform were measured from src/assets/call.m4a.
export const length = 21.21;

export const lines: { who: 'Caller' | 'Agent'; text: string; start: number; end: number; did?: string }[] = [
  { who: 'Caller', start: 0.35, end: 4.06, text: 'Hi, I have a ride tomorrow at one. Can I move it to three?' },
  { who: 'Agent', start: 4.81, end: 7.85, text: 'Let me check. I see your 1:00 PM pickup for tomorrow.' },
  { who: 'Agent', start: 9, end: 12.59, text: 'Three o’clock is open. Should I move your pickup to 3:00 PM?', did: 'Checked the schedule' },
  { who: 'Caller', start: 13.24, end: 14.21, text: 'Yes, please.' },
  { who: 'Agent', start: 15.46, end: 18.8, text: 'Done. Your pickup is tomorrow at 3:00 PM. Anything else?', did: 'Moved the pickup' },
  { who: 'Caller', start: 19.4, end: 20.71, text: 'No, that’s it. Thanks!', did: 'Tagged the call as resolved' },
];

/** Loudness from 0 to 99 along the call, negative while the caller speaks. */
export const wave = [0,0,0,0,-30,-99,-83,-53,-49,-44,-63,-53,-34,-64,-53,-50,-21,-38,-31,-56,-70,-54,-47,-30,-31,-46,-12,-3,-1,-2,-2,-1,-75,-59,-62,-37,-54,-44,-47,-24,-24,-9,-21,-59,-32,-5,0,0,0,0,0,0,0,0,39,78,88,55,65,81,24,12,2,2,1,89,78,77,90,70,81,94,68,33,81,75,50,35,43,67,12,42,49,67,68,47,34,26,11,0,0,0,0,0,0,0,0,0,0,0,0,3,39,80,86,82,23,84,94,31,51,71,64,52,33,26,26,1,1,1,23,75,98,99,99,77,77,21,54,37,66,15,54,16,55,62,19,60,69,44,29,21,2,0,0,0,0,0,0,-1,-47,-99,-29,-17,-48,-77,-33,-13,-11,-17,-4,0,0,0,0,0,0,0,0,0,0,0,0,0,0,98,99,81,46,68,21,62,64,55,55,52,67,85,72,74,69,43,15,49,71,22,52,56,40,32,27,2,1,1,80,99,61,81,58,35,40,55,6,0,0,0,0,0,0,-6,-36,-89,-69,-82,-40,-29,-67,-6,-5,-83,-39,-12,-24,-17,-1,0,0,0,0,0];
