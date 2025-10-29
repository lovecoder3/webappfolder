var path = `M 10 100 Q 500 100 1380 100`;
var finalpath = `M 10 100 Q 500 100 1380 100`;

var string = document.querySelector("#string");

function move(dets) {
  path = `M 10 100 Q ${dets.x} ${dets.y} 1500 100`;

  gsap.to("svg path", {
    duration: 0.2,
    attr: { d: path },
    ease: "power3.out",
  });
}

function leave(dets) {
  finalpath = `M 10 100 Q 500 100 1500 100`;
  gsap.to("svg path", {
    duration: 1.5,
    ease: "elastic.out(1,0.2)",
    attr: { d: finalpath },
  });
}

string.addEventListener("mousemove", move);

string.addEventListener("mouseleave", leave);
