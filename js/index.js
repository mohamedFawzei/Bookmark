const bookmarkName = document.getElementById("bookmarkName");
const bookmarkURL = document.getElementById("bookmarkURL");
const submitBtn = document.getElementById("submitBtn");
const layerAlert = document.getElementById("layerAlert");
const closeLayer = document.getElementById("closeBtn");
const tableContent = document.getElementById("tableContent");

const bookmarkList = JSON.parse(localStorage.getItem("bookmarks")) || [];
showBookmarks();

submitBtn.addEventListener("click", function () {
  if (validData()) {
    let urlValue = bookmarkURL.value;
    if (!urlValue.startsWith("http://") && !urlValue.startsWith("https://")) {
      urlValue = `https://${urlValue}`;
    }

    const bookMark = {
      name: bookmarkName.value,
      url: urlValue,
    };

    bookmarkList.push(bookMark);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
    clear();
    showBookmarks();
    console.log(bookmarkList);
  } else {
    layerAlert.classList.remove("d-none");
  }
});
// Clear form inputs
function clear() {
  bookmarkName.value = "";
  bookmarkURL.value = "";
  bookmarkName.classList.remove("is-valid", "is-invalid");
  bookmarkURL.classList.remove("is-valid", "is-invalid");
}
// check if all data is valid
function validData() {
  const isNameValid = validName();
  const isUrlValid = validURL();
  return isNameValid && isUrlValid;
}

// Validate Name
function validName() {
  const regexName = /^\w{3,}$/;
  if (regexName.test(bookmarkName.value)) {
    bookmarkName.classList.add("is-valid");
    bookmarkName.classList.remove("is-invalid");
    return true;
  }
  bookmarkName.classList.add("is-invalid");
  bookmarkName.classList.remove("is-valid");
  return false;
}

// Validate URL
function validURL() {
  const regexUrl =
    /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/i;
  if (regexUrl.test(bookmarkURL.value)) {
    bookmarkURL.classList.add("is-valid");
    bookmarkURL.classList.remove("is-invalid");
    return true;
  }
  bookmarkURL.classList.add("is-invalid");
  bookmarkURL.classList.remove("is-valid");
  return false;
}

// Close layer
closeLayer.addEventListener("click", function () {
  layerAlert.classList.add("d-none");
});

// Show bookmarks in table
function showBookmarks() {
  const container = bookmarkList
    .map((bookmark, i) => {
      return `
        <tr>
          <td>${i + 1}</td>
          <td>${bookmark.name}</td>
          <td>
            <button class="btn btn-success" onclick="visitUrl('${
              bookmark.url
            }')">
              <i class="fa-solid fa-eye pe-2"></i> Visit
            </button>
          </td>
          <td>
            <button class="btn btn-danger" onclick="deleteBookmark(${i})">
              <i class="fa-solid fa-trash-can pe-2"></i> Delete
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  tableContent.innerHTML = container;
}

// Go to the bookmarked page
function visitUrl(url) {
  window.open(url, "_blank");
}

// Delete bookmark
function deleteBookmark(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
  showBookmarks();
}

// Live validation
bookmarkName.addEventListener("keyup", validName);
bookmarkURL.addEventListener("keyup", validURL);
