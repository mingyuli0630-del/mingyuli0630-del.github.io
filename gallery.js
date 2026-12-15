const viewer = document.querySelector("#photoViewer");
const figures = Array.from(document.querySelectorAll(".teaching-gallery figure"));
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + figures.length) % figures.length;
  const figure = figures[currentPhoto];
  const original = figure.querySelector("img");
  const image = viewer.querySelector("img");
  image.src = original.src;
  image.alt = original.alt;
  viewer.querySelector("#photoTitle").textContent = figure.querySelector("figcaption span").textContent;
  viewer.querySelector("#photoNumber").textContent = (currentPhoto + 1) + " / " + figures.length;
}

figures.forEach((figure, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "enlarge-photo";
  button.textContent = "放大";
  button.setAttribute("aria-label", "放大照片：" + figure.querySelector("img").alt);
  button.addEventListener("click", () => {
    showPhoto(index);
    viewer.showModal();
  });
  figure.append(button);
});
viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
viewer.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => showPhoto(currentPhoto + Number(button.dataset.step)));
});
viewer.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
});
