const rastalar = [1, 2, 3, 4];
let x = 0;
const gap = 10;

rastalar.forEach((rasta, index) => {
  const isFirst = index === 0;
  const isLast = index === rastalar.length - 1;

  const width = (isFirst &&  isLast) ? 150 : 120;
  const height = 120;

  const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  rect.setAttribute("x", x);
  rect.setAttribute("y", 0);
  rect.setAttribute("width", width);
  rect.setAttribute("height", height);
  rect.setAttribute("fill", isFirst && isLast ? "#FFD700" : "#87CEEB");

  document.querySelector("svg").appendChild(rect);

  x += width + gap;
});