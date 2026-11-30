const storageKey = "civicPortalComplaints";

const sampleComplaints = [
  {
    id: "CIV-1001",
    issue: "Pothole",
    location: "Main Street",
    status: "In Progress"
  },
  {
    id: "CIV-1002",
    issue: "Streetlight",
    location: "Park Road",
    status: "Submitted"
  },
  {
    id: "CIV-1003",
    issue: "Garbage",
    location: "Market Area",
    status: "Resolved"
  }
];

let savedComplaints = [];

try {
  const storedComplaints = JSON.parse(localStorage.getItem(storageKey));

  if (Array.isArray(storedComplaints)) {
    savedComplaints = storedComplaints;
  }
} catch {
  savedComplaints = [];
}

const complaintForm = document.getElementById("complaint-form");
const complaintRows = document.getElementById("complaint-rows");
const trackingForm = document.getElementById("tracking-form");
const trackingIdInput = document.getElementById("tracking-id");
const trackingResult = document.getElementById("tracking-result");
const photoInput = document.getElementById("photo");
const photoPreview = document.getElementById("photo-preview");

function getAllComplaints() {
  return [...sampleComplaints, ...savedComplaints];
}

function displayComplaints() {
  complaintRows.replaceChildren();

  getAllComplaints().forEach((complaint) => {
    const row = document.createElement("tr");

    [
      complaint.id,
      complaint.issue,
      complaint.location,
      complaint.status
    ].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    complaintRows.appendChild(row);
  });
}

displayComplaints();

complaintForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const complaint = {
    id: `CIV-${1004 + savedComplaints.length}`,
    issue: document.getElementById("category").value,
    location: document.getElementById("location").value,
    status: "Submitted"
  };

  savedComplaints.push(complaint);
  localStorage.setItem(storageKey, JSON.stringify(savedComplaints));
  displayComplaints();

  complaintForm.reset();
  photoPreview.removeAttribute("src");
  photoPreview.hidden = true;

  alert(`Report submitted! Your complaint ID is ${complaint.id}`);
});

trackingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const searchedId = trackingIdInput.value.trim().toUpperCase();

  const complaint = getAllComplaints().find(
    (item) => item.id.toUpperCase() === searchedId
  );

  if (complaint) {
    trackingResult.textContent =
      `${complaint.id}: ${complaint.status} — ${complaint.issue}, ${complaint.location}.`;
  } else {
    trackingResult.textContent =
      "Complaint ID not found. Check the ID and try again.";
  }
});

photoInput.addEventListener("change", () => {
  const photo = photoInput.files[0];

  if (photo) {
    photoPreview.src = URL.createObjectURL(photo);
    photoPreview.hidden = false;
  } else {
    photoPreview.removeAttribute("src");
    photoPreview.hidden = true;
  }
});