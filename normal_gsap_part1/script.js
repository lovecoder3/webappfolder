gsap.to(".box1", {
  x: 1200,
  duration: 2,
  delay: 1,
  rotate: 360,
  backgroundColor: "blue",
  borderRadius: "50%",
});

gsap.from(".box2", {
  x: 300,
  y: 300,
  duration: 2,
  delay: 1,
  rotate: 360,
  backgroundColor: "red",
  borderRadius: "50%",
});

gsap.from("h1", {
  color: "blue",
  opacity: 0,
  duration: 1,
  y: 30,
  delay: 1,
  stagger: 0.3,
});

gsap.to(".box", {
  x: 1200,
  duration: 2,
  borderRadius: "50%",
  delay: 1,
  repeat: -1,
  rotate: 360,
  yoyo: true,
});

let tl = gsap.timeline();

tl.to(".box3", {
  x: 1200,
  duration: 2,
  borderRadius: "50%",
  delay: 1,
});

tl.to(".box4", {
  x: 1200,
  duration: 2,
  borderRadius: "50%",
});

tl.to(".box5", {
  x: 1200,
  duration: 2,
  borderRadius: "50%",
});
