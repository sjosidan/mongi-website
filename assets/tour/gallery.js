(() => {
  const names = {
    phone: ["Daily games", "Hinto", "Codeweave", "Nixnum", "Crossword", "CageCalc", "My progress", "Activity log"],
    tablet: ["Daily games", "Shikaku", "Codeweave", "Nixnum", "Crossword", "Anagram", "My progress", "My avatar"]
  };
  const tour = document.querySelector("#tour");
  const film = tour.querySelector("video");
  document.querySelector('.play-web a[href="#tour"]').onclick = () => {
    // The native player remains available if playback is blocked.
    film.play().catch(() => {});
  };
  const shots = tour.querySelector(".shots");
  const zoom = tour.querySelector("#zoom");
  const devices = tour.querySelectorAll("[data-device]");
  let device = "phone";
  let index = 0;
  const count = () => device === "phone" ? 2 : 1;
  const url = n => "assets/tour/" + device + (n + 1) + ".webp";

  function render() {
    const start = index - index % count();
    const total = names[device].length;
    if (zoom.open) {
      const img = zoom.querySelector("img");
      img.src = url(index);
      img.alt = names[device][index];
      zoom.querySelector("output").textContent = img.alt + " · " + (index + 1) + "/" + total;
      return;
    }
    shots.classList.toggle("tablet", device === "tablet");
    Array.from(shots.children).forEach((link, n) => {
      link.hidden = n >= count();
      if (link.hidden) return;
      const img = link.querySelector("img");
      img.src = link.href = url(start + n);
      img.alt = names[device][start + n] + " on " + device + ". Enlarge screenshot";
      img.width = device === "phone" ? 900 : 1500;
      img.height = device === "phone" ? 1600 : 1000;
    });
    const range = count() === 2 ? (start + 1) + "–" + (start + 2) : String(start + 1);
    tour.querySelector(".tour-foot output").textContent = range + " of " + total;
  }
  function move(delta) {
    const length = names[device].length;
    index = (index + delta * (zoom.open ? 1 : count()) + length) % length;
    render();
  }
  for (const button of devices) {
    button.onclick = () => {
      if (device === button.dataset.device) return;
      device = button.dataset.device;
      devices.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      index = 0;
      render();
    };
  }
  for (const button of tour.querySelectorAll("[data-step]")) {
    button.onclick = () => move(Number(button.dataset.step));
  }
  shots.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || !zoom.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    index = index - index % count() + Array.from(shots.children).indexOf(link);
    film.pause();
    zoom.showModal();
    render();
  });
  zoom.onkeydown = event => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  zoom.onclose = render;
  tour.querySelector("#close-shot").onclick = () => zoom.close();
  render();
})();
