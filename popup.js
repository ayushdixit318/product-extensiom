const productiveSites = ["github.com", "stackoverflow.com", "codepen.io"];
const report = document.getElementById("report");
const summary = document.getElementById("summary");

chrome.storage.local.get(["tracking"], (data) => {
  const tracking = data.tracking || {};
  let total = 0;
  let productive = 0;

  for (const site in tracking) {
    const time = tracking[site];
    const minutes = (time / 60).toFixed(2);
    const li = document.createElement("li");
    li.textContent = `${site}: ${minutes} mins`;
    report.appendChild(li);

    total += time;
    if (productiveSites.includes(site)) productive += time;
  }

  const percent = ((productive / total) * 100).toFixed(1) || 0;
  summary.textContent = `Productivity: ${percent}%`;
});
