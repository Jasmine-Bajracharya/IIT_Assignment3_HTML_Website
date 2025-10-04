// To render the navigation bar from nav.html in order to remove redeundant code for the nav bar in each page, I have chosen to dynamically render the content in the content-area using JS
document.addEventListener("DOMContentLoaded", () => {
  let depth = window.location.pathname.split("/").length - 2;
  let pathToRoot = "../".repeat(depth);

  fetch(pathToRoot + "nav.html")
    .then((response) => response.text())
    .then((data) => {
      document.getElementById("navbar").innerHTML = data;
    })
    .catch((error) => console.error("Error loading navigation:", error));
});

// To load the content of index.html from homw into the home page initially and by default.
loadContent("/Home/index.html", "New Era of AI. Are we finished?");

// Function to load content into .content-area
function loadContent(filePath, title) {
  fetch(filePath)
    .then((response) => response.text())
    .then((html) => {
      toggleHeader(filePath);
      handleHeaderTitle(title);
      document.getElementById("content-area").innerHTML = html;

      const folderPath = filePath.substring(0, filePath.lastIndexOf("/"));
      const scriptPath = `${folderPath}/script.js`;

      // Remove any existing script with the same path
      const existingScript = document.querySelector(
        `script[src*="${folderPath}/script.js"]`
      );
      if (existingScript) {
        existingScript.remove();
      }

      fetch(scriptPath, { method: "HEAD" }).then((res) => {
        if (res.ok) {
          import(`${scriptPath}?t=${Date.now()}`)
            .then((module) => {
              if (module.init) {
                module.init();
              }
            })
            .catch(console.error);
        }
      });

      // Loading the css dynamically
      const cssPath = `${folderPath}/style.css`;

      const existingCSS = document.querySelector(
        `link[href*="${folderPath}/style.css"]`
      );
      if (existingCSS) {
        existingCSS.remove();
      }

      fetch(cssPath, { method: "HEAD" })
        .then((res) => {
          if (res.ok) {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = `${cssPath}?t=${Date.now()}`;
            document.head.appendChild(link);
          }
        })
        .catch(() => {});
    })
    .catch((err) => {
      document.getElementById("content-area").innerHTML =
        "<p>Failed to load content.</p>";
      console.error("Error loading content:", err);
    });
}

// Loading and changing the header dynamically while the page changes
function toggleHeader(filePath) {
  const mainHeader = document.getElementById("page-header-main");
  const inlineHeader = document.getElementById("page-header-inline");

  if (filePath === "/Home/index.html") {
    mainHeader.style.display = "block";
    inlineHeader.style.display = "none";
  } else {
    mainHeader.style.display = "none";
    inlineHeader.style.display = "block";
  }
}

function handleHeaderTitle(title) {
  const headers = document.querySelectorAll(".header-title");

  // For each is used because layout differs in main.html and other pages, therefore the position of headers and their styles differ because of which the looping is required
  headers.forEach((header) => {
    header.textContent = title;
  });
}
