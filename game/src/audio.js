// Procedural arena sound: granite clack, brush scrub, crowd swell. No files.
let ctx = null;
export function unlockAudio(){ if (!ctx){ try{ ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} }
  if (ctx && ctx.state==='suspended') ctx.resume(); }
function tone(freq, dur, type, gain, slideTo){
  if (!ctx) return; const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime+dur);
  g.gain.setValueAtTime(gain, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+dur);
  o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime+dur);
}
export function clack(hard){ tone(1400+hard*900, 0.09, 'triangle', 0.16); tone(320, 0.12, 'sine', 0.1); }
export function brushScrub(power){ tone(220+power*160, 0.07, 'sawtooth', 0.028); }
export function crowdSwell(big){ tone(big?523:392, 0.7, 'sine', 0.07, big?784:523);
  tone(big?659:494, 0.7, 'sine', 0.05, big?988:659); }
export function releaseSlide(){ tone(180, 0.5, 'sine', 0.05, 90); }
