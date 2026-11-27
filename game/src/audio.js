export function createAudio(muted=false) {
  let ctx;
  const audio={muted, unlock(){
    try{ctx??=new AudioContext();return ctx.resume().catch(()=>{});}catch{audio.muted=true;return Promise.resolve();}
  },play(name){
    if(audio.muted||!ctx||ctx.state!=='running')return;
    const notes={flap:[310,110,.12,'triangle'],knife:[1000,160,.16,'sawtooth'],clang:[170,55,.28,'square'],putter:[48,31,.085,'triangle'],corn:[660,990,.13,'sine'],win:[440,880,.6,'triangle'],caught:[160,60,.6,'sawtooth'],title:[294,440,.24,'triangle']};
    const [from,to,duration,type]=notes[name]||notes.flap;
    const oscillator=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
    oscillator.type=type;oscillator.frequency.setValueAtTime(from,now);oscillator.frequency.exponentialRampToValueAtTime(to,now+duration);
    gain.gain.setValueAtTime(name==='putter'?.035:.085,now);gain.gain.exponentialRampToValueAtTime(.001,now+duration);
    oscillator.connect(gain);gain.connect(ctx.destination);oscillator.start(now);oscillator.stop(now+duration);
  }};return audio;
}
