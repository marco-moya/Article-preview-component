const d = document,
  $author = d.getElementById("author"),
  $sharePanel = d.getElementById("share-panel"),
  $btnShare = d.getElementById("btn-share");

$btnShare.addEventListener("click", (e) => {
  $sharePanel.classList.toggle("hidden");
  $btnShare.classList.toggle("active");
});