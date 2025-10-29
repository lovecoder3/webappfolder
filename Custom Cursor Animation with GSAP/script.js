var main = document.querySelector("#main");

var courser = document.querySelector("#courser");
var imageDiv = document.querySelector("#image");

main.addEventListener("mousemove", function (dets) {
  gsap.to(courser, {
    x: dets.x,
    y: dets.y,
    duration: 1,
    ease: "back.out",
  });
});

imageDiv.addEventListener("mouseenter", function () {
  courser.innerHTML = "View More";
  gsap.to(courser, {
    scale: 4,
    backgroundColor: "#ffffff8a",
  });
});

imageDiv.addEventListener("mouseleave", function () {
  courser.innerHTML = "";
  gsap.to(courser, {
    scale: 1,
    backgroundColor: "#fff",
  });
});
