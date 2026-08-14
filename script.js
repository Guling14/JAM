gsap.registerPlugin(ScrollTrigger);

const jam = document.querySelector(".layer-jam");
const menit = document.querySelector(".layer-menit");

// Total putaran: 12 jam = 1 putaran penuh 360 derajat jarum jam pendek.
// 1 layar scroll = 3 jam  ->  4 layar scroll (400vh) = 12 jam.
const TOTAL_HOURS = 12;

// Proxy object untuk di-tween oleh GSAP supaya interpolasinya smooth (bukan snap langsung ke scroll value).
const state = { progress: 0 };

function render() {
  const totalHours = state.progress * TOTAL_HOURS;
  const hourDeg = totalHours * 30; // 360deg / 12 jam
  const minuteDeg = totalHours * 360; // 360deg / 1 jam (12 putaran dalam 12 jam)

  gsap.set(jam, { rotate: hourDeg });
  gsap.set(menit, { rotate: minuteDeg });
}

ScrollTrigger.create({
  trigger: "#scrollTrack",
  start: "top top",
  end: "bottom bottom",
  pin: "#pinStage",
  pinSpacing: false,
  scrub: 1,
  onUpdate: (self) => {
    // Tween progress secara halus menuju posisi scroll saat ini (efek smooth ala GSAP)
    gsap.to(state, {
      progress: self.progress,
      duration: 0.5,
      ease: "power2.out",
      overwrite: true,
      onUpdate: render,
    });
  },
});

render();
