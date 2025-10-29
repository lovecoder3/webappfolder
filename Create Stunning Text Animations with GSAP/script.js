function breakThetext() {
  var h1 = document.querySelector("h1");
  var h1Context = h1.textContent;
  var splitText = h1Context.split("");

  var halfText = splitText.length / 2;

  var clutter = "";

  splitText.forEach(function (elem, idx) {
    if (idx < halfText) {
      clutter += `<span class="a">${elem}</span>`;
    } else {
      clutter += `<span class="b">${elem}</span>`;
    }

    h1.innerHTML = clutter;
  });
}

breakThetext();

gsap.from("h1 .a", {
  y: 50,
  opacity: 0,
  duration: 0.5,
  delay: 0.5,
  stagger: 0.15,
});
gsap.from("h1 .b", {
  y: 50,
  opacity: 0,
  duration: 0.5,
  delay: 0.5,
  stagger: -0.15,
});
