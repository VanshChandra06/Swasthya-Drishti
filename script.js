/* Vanilla JavaScript for Swasthya Drishti Health Centre Update Portal */

const INITIAL_CENTRES = [
  {
    id: "HC-001",
    name: "Shakarpur Urban Health Centre",
    type: "Health Centre",
    district: "East Delhi",
    totalBeds: 30,
    occupiedBeds: 18,
    availableBeds: 12,
    doctorCount: 5,
    doctorsPresent: 3,
    lastUpdated: "2026-07-08T09:00:00Z"
  },
  {
    id: "HC-002",
    name: "Laxmi Nagar Dispensary",
    type: "Dispensary",
    district: "East Delhi",
    totalBeds: 10,
    occupiedBeds: 9,
    availableBeds: 1,
    doctorCount: 3,
    doctorsPresent: 2,
    lastUpdated: "2026-07-08T09:05:00Z"
  },
  {
    id: "HC-003",
    name: "Mayur Vihar Primary Health Centre",
    type: "Primary Health Centre",
    district: "East Delhi",
    totalBeds: 25,
    occupiedBeds: 12,
    availableBeds: 13,
    doctorCount: 6,
    doctorsPresent: 5,
    lastUpdated: "2026-07-08T09:10:00Z"
  },
  {
    id: "HC-004",
    name: "Patparganj Community Health Centre",
    type: "Community Health Centre",
    district: "East Delhi",
    totalBeds: 50,
    occupiedBeds: 46,
    availableBeds: 4,
    doctorCount: 12,
    doctorsPresent: 7,
    lastUpdated: "2026-07-08T08:55:00Z"
  },
  {
    id: "HC-005",
    name: "Gandhi Nagar Health Centre",
    type: "Health Centre",
    district: "East Delhi",
    totalBeds: 15,
    occupiedBeds: 5,
    availableBeds: 10,
    doctorCount: 4,
    doctorsPresent: 4,
    lastUpdated: "2026-07-08T08:40:00Z"
  },
  {
    id: "HC-006",
    name: "Trilokpuri Dispensary",
    type: "Dispensary",
    district: "East Delhi",
    totalBeds: 8,
    occupiedBeds: 2,
    availableBeds: 6,
    doctorCount: 3,
    doctorsPresent: 1,
    lastUpdated: "2026-07-08T08:30:00Z"
  }
];

const INITIAL_MEDICINES = {
  "HC-001": [
    { name: "Paracetamol", stock: 500, minStock: 100, isEssential: true },
    { name: "ORS", stock: 15, minStock: 30, isEssential: true },
    { name: "Amoxicillin", stock: 120, minStock: 50, isEssential: true },
    { name: "Insulin", stock: 8, minStock: 10, isEssential: true },
    { name: "Zinc Tablets", stock: 300, minStock: 50, isEssential: false },
    { name: "Iron Folic Acid Tablets", stock: 450, minStock: 100, isEssential: false }
  ],
  "HC-002": [
    { name: "Paracetamol", stock: 200, minStock: 50, isEssential: true },
    { name: "ORS", stock: 80, minStock: 20, isEssential: true },
    { name: "Amoxicillin", stock: 0, minStock: 25, isEssential: true },
    { name: "Insulin", stock: 15, minStock: 5, isEssential: true },
    { name: "Zinc Tablets", stock: 0, minStock: 10, isEssential: false },
    { name: "Iron Folic Acid Tablets", stock: 120, minStock: 30, isEssential: false }
  ],
  "HC-003": [
    { name: "Paracetamol", stock: 600, minStock: 100, isEssential: true },
    { name: "ORS", stock: 150, minStock: 30, isEssential: true },
    { name: "Amoxicillin", stock: 90, minStock: 40, isEssential: true },
    { name: "Insulin", stock: 5, minStock: 10, isEssential: true },
    { name: "Zinc Tablets", stock: 250, minStock: 50, isEssential: false },
    { name: "Iron Folic Acid Tablets", stock: 400, minStock: 80, isEssential: false }
  ],
  "HC-004": [
    { name: "Paracetamol", stock: 1200, minStock: 200, isEssential: true },
    { name: "ORS", stock: 40, minStock: 50, isEssential: true },
    { name: "Amoxicillin", stock: 300, minStock: 100, isEssential: true },
    { name: "Insulin", stock: 22, minStock: 15, isEssential: true },
    { name: "Zinc Tablets", stock: 500, minStock: 100, isEssential: false },
    { name: "Iron Folic Acid Tablets", stock: 800, minStock: 200, isEssential: false }
  ],
  "HC-005": [
    { name: "Paracetamol", stock: 150, minStock: 50, isEssential: true },
    { name: "ORS", stock: 35, minStock: 20, isEssential: true },
    { name: "Amoxicillin", stock: 40, minStock: 20, isEssential: true },
    { name: "Insulin", stock: 0, minStock: 5, isEssential: true },
    { name: "Zinc Tablets", stock: 100, minStock: 20, isEssential: false },
    { name: "Iron Folic Acid Tablets", stock: 150, minStock: 40, isEssential: false }
  ],
  "HC-006": [
    { name: "Paracetamol", stock: 300, minStock: 50, isEssential: true },
    { name: "ORS", stock: 50, minStock: 20, isEssential: true },
    { name: "Amoxicillin", stock: 70, minStock: 25, isEssential: true },
    { name: "Insulin", stock: 12, minStock: 5, isEssential: true },
    { name: "Zinc Tablets", stock: 80, minStock: 15, isEssential: false },
    { name: "Iron Folic Acid Tablets", stock: 110, minStock: 30, isEssential: false }
  ]
};

const INITIAL_DOCTORS = {
  "HC-001": [
    { id: "doc-11", name: "Dr. Anjali Sharma", isPresent: true, lastCheckIn: "09:00", lastCheckOut: null },
    { id: "doc-12", name: "Dr. Ramesh Patel", isPresent: true, lastCheckIn: "08:30", lastCheckOut: null },
    { id: "doc-13", name: "Dr. Vikas Gupta", isPresent: true, lastCheckIn: "08:45", lastCheckOut: null },
    { id: "doc-14", name: "Dr. Neha Sen", isPresent: false, lastCheckIn: null, lastCheckOut: null },
    { id: "doc-15", name: "Dr. K. C. Paul", isPresent: false, lastCheckIn: null, lastCheckOut: null }
  ],
  "HC-002": [
    { id: "doc-21", name: "Dr. Suman Rao", isPresent: true, lastCheckIn: "09:00", lastCheckOut: null },
    { id: "doc-22", name: "Dr. Amit Khanna", isPresent: true, lastCheckIn: "08:15", lastCheckOut: null },
    { id: "doc-23", name: "Dr. Rita Singh", isPresent: false, lastCheckIn: null, lastCheckOut: null }
  ],
  "HC-003": [
    { id: "doc-31", name: "Dr. Priya Nair", isPresent: true, lastCheckIn: "08:50", lastCheckOut: null },
    { id: "doc-32", name: "Dr. Sunil Verma", isPresent: true, lastCheckIn: "08:30", lastCheckOut: null },
    { id: "doc-33", name: "Dr. Jayant Bose", isPresent: true, lastCheckIn: "09:10", lastCheckOut: null },
    { id: "doc-34", name: "Dr. Alok Roy", isPresent: true, lastCheckIn: "08:45", lastCheckOut: null },
    { id: "doc-35", name: "Dr. Huma Khan", isPresent: true, lastCheckIn: "09:00", lastCheckOut: null },
    { id: "doc-36", name: "Dr. S. K. Mitra", isPresent: false, lastCheckIn: null, lastCheckOut: null }
  ],
  "HC-004": [
    { id: "doc-41", name: "Dr. Rajesh Mehta", isPresent: true, lastCheckIn: "08:00", lastCheckOut: null },
    { id: "doc-42", name: "Dr. Shalini Joshi", isPresent: true, lastCheckIn: "08:15", lastCheckOut: null },
    { id: "doc-43", name: "Dr. Vikram Malhotra", isPresent: true, lastCheckIn: "08:30", lastCheckOut: null },
    { id: "doc-44", name: "Dr. Neha Goyal", isPresent: true, lastCheckIn: "08:45", lastCheckOut: null },
    { id: "doc-45", name: "Dr. Suresh Das", isPresent: true, lastCheckIn: "08:50", lastCheckOut: null },
    { id: "doc-46", name: "Dr. Pooja Hedge", isPresent: true, lastCheckIn: "09:00", lastCheckOut: null },
    { id: "doc-47", name: "Dr. Ajay Dev", isPresent: true, lastCheckIn: "09:05", lastCheckOut: null },
    { id: "doc-48", name: "Dr. Meera Nair", isPresent: false, lastCheckIn: null, lastCheckOut: null },
    { id: "doc-49", name: "Dr. Preeti Lal", isPresent: false, lastCheckIn: null, lastCheckOut: null },
    { id: "doc-4a", name: "Dr. Naman Shah", isPresent: false, lastCheckIn: null, lastCheckOut: null },
    { id: "doc-4b", name: "Dr. Vipul Sen", isPresent: false, lastCheckIn: null, lastCheckOut: null },
    { id: "doc-4c", name: "Dr. G. S. Gill", isPresent: false, lastCheckIn: null, lastCheckOut: null }
  ],
  "HC-005": [
    { id: "doc-51", name: "Dr. Rajiv Mishra", isPresent: true, lastCheckIn: "08:30", lastCheckOut: null },
    { id: "doc-52", name: "Dr. Tanvi Shah", isPresent: true, lastCheckIn: "08:45", lastCheckOut: null },
    { id: "doc-53", name: "Dr. Manoj Joshi", isPresent: true, lastCheckIn: "08:50", lastCheckOut: null },
    { id: "doc-54", name: "Dr. Richa Paul", isPresent: true, lastCheckIn: "09:00", lastCheckOut: null }
  ],
  "HC-006": [
    { id: "doc-61", name: "Dr. Arun Kumar", isPresent: true, lastCheckIn: "08:30", lastCheckOut: null },
    { id: "doc-62", name: "Dr. Meena Bisht", isPresent: false, lastCheckIn: null, lastCheckOut: null },
    { id: "doc-63", name: "Dr. Tarun Garg", isPresent: false, lastCheckIn: null, lastCheckOut: null }
  ]
};

// Global state variables
let stateCentres = [];
let stateMedicines = {};
let stateDoctors = {};
let stateUpdates = [];
let selectedCentreId = "HC-001";
let tempUploadedPhotos = []; // holds objects { imageId, fileName, fileType, base64Data, uploadedAt }

// Load state from localStorage or load defaults
// Load state from localStorage or load defaults
async function loadState() {
  try {
    const response = await fetch('http://localhost:5000/api/state');
    const data = await response.json();
    
    stateCentres = data.centres;
    stateMedicines = data.medicines;
    stateDoctors = data.doctors;
    stateUpdates = data.updates;

    if (stateCentres.length > 0 && !stateCentres.some(c => c.id === selectedCentreId)) {
      selectedCentreId = stateCentres[0].id;
    }
    renderApp();
  } catch (error) {
    console.error("Backend error:", error);
    alert("Could not connect to the backend server. Make sure your Flask app is running on port 5000.");
  }
}

// Save back to localStorage
function saveToLocalStorage() {
  localStorage.setItem("swasthya_centres", JSON.stringify(stateCentres));
  localStorage.setItem("swasthya_medicines", JSON.stringify(stateMedicines));
  localStorage.setItem("swasthya_doctors", JSON.stringify(stateDoctors));
  localStorage.setItem("swasthya_updates", JSON.stringify(stateUpdates));
}

// Live clock updater
function startClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;
  setInterval(() => {
    const d = new Date();
    // Indian standard time formatted
    clockEl.innerText = d.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true,
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) + " IST";
  }, 1000);
}

// Calculate centre status deterministically
function computeCentreStatus(centre) {
  const medicines = stateMedicines[centre.id] || [];
  
  // Available beds %
  const availablePct = (centre.availableBeds / centre.totalBeds) * 100;
  
  // Doctors present %
  const doctorPct = (centre.doctorsPresent / centre.doctorCount) * 100;
  
  let isCritical = false;
  let isWarning = false;
  const issues = [];

  // Bed rules
  if (availablePct < 10) {
    isCritical = true;
    issues.push(`Critical bed scarcity: Only ${centre.availableBeds} available (${availablePct.toFixed(1)}%)`);
  } else if (availablePct < 20) {
    isWarning = true;
    issues.push(`Low bed availability: ${centre.availableBeds} available (${availablePct.toFixed(1)}%)`);
  }

  // Doctor rules
  if (doctorPct < 60) {
    isCritical = true;
    issues.push(`Severe doctor deficit: ${centre.doctorsPresent}/${centre.doctorCount} present (${doctorPct.toFixed(1)}%)`);
  } else if (doctorPct < 80) {
    isWarning = true;
    issues.push(`Doctor deficit warning: ${centre.doctorsPresent}/${centre.doctorCount} present (${doctorPct.toFixed(1)}%)`);
  }

  // Medicine rules
  medicines.forEach(m => {
    if (m.isEssential) {
      if (m.stock === 0) {
        isCritical = true;
        issues.push(`Critical stockout: Essential medicine "${m.name}" is completely out of stock`);
      } else if (m.stock < m.minStock) {
        isWarning = true;
        issues.push(`Low Stock: Essential medicine "${m.name}" is below minimum buffer stock (${m.stock} vs ${m.minStock})`);
      }
    }
  });

  if (isCritical) {
    return { status: "CRITICAL", badgeClass: "badge-critical", alertClass: "alert-critical", issues };
  } else if (isWarning) {
    return { status: "NEEDS ATTENTION", badgeClass: "badge-warning", alertClass: "alert-warning", issues };
  } else {
    return { status: "GOOD", badgeClass: "badge-good", alertClass: "alert-good", issues: ["All operational criteria met successfully. No critical resource deficits."] };
  }
}

// Generate unique ID
function generateId(prefix) {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

// Reset data to default
window.clearAllDemoData = function() {
  if (confirm("Are you sure you want to clear all data and restore original government demo records? This will clear all update history.")) {
    localStorage.removeItem("swasthya_centres");
    localStorage.removeItem("swasthya_medicines");
    localStorage.removeItem("swasthya_doctors");
    localStorage.removeItem("swasthya_updates");
    loadState();
    // reset form inputs
    resetUpdateForm();
    // hide summary
    document.getElementById("summary-output-card").style.display = "none";
    document.getElementById("gemini-json-card").style.display = "none";
    
    renderApp();
    alert("System database restored to default configurations.");
  }
};

// Selection logic
window.selectCentre = function(centreId) {
  selectedCentreId = centreId;
  resetUpdateForm();
  renderApp();
};

// Search logic
window.handleSearch = function() {
  const query = document.getElementById("search-query").value.toLowerCase().trim();
  const listEl = document.getElementById("centre-list-container");
  listEl.innerHTML = "";

  const filtered = stateCentres.filter(c => 
    c.name.toLowerCase().includes(query) || 
    c.id.toLowerCase().includes(query) ||
    c.district.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="empty-text" style="padding:1rem;">No matching health centres found.</p>`;
    return;
  }

  filtered.forEach(c => {
    const item = document.createElement("div");
    item.className = `centre-item ${c.id === selectedCentreId ? 'active' : ''}`;
    item.onclick = () => selectCentre(c.id);

    const score = computeCentreStatus(c);

    item.innerHTML = `
      <div>
        <div class="centre-name">${c.name}</div>
        <div class="centre-sub">${c.type} • ${c.district}</div>
      </div>
      <span class="badge ${score.badgeClass}">${score.status}</span>
    `;
    listEl.appendChild(item);
  });
};

// Populate static medicine & doctor lists in form
function populateFormFields(centreId) {
  // Beds read-only values
  const centre = stateCentres.find(c => c.id === centreId);
  if (!centre) return;

  document.getElementById("form-old-total-beds").value = centre.totalBeds;
  document.getElementById("form-old-occupied-beds").value = centre.occupiedBeds;
  document.getElementById("form-old-available-beds").value = centre.availableBeds;

  // New occupied beds defaults to current occupied beds
  document.getElementById("form-new-occupied-beds").value = centre.occupiedBeds;

  // Doctors selection
  const doctors = stateDoctors[centreId] || [];
  const docSelect = document.getElementById("form-doctor-select");
  docSelect.innerHTML = `<option value="">-- Select Doctor --</option>`;
  doctors.forEach(d => {
    docSelect.innerHTML += `<option value="${d.id}">${d.name} (${d.isPresent ? 'Present / In-Shift' : 'Absent / Out-of-Shift'})</option>`;
  });

  // Medicines selection
  const medicines = stateMedicines[centreId] || [];
  const medSelect = document.getElementById("form-medicine-select");
  medSelect.innerHTML = `<option value="">-- Select Medicine --</option>`;
  medicines.forEach(m => {
    medSelect.innerHTML += `<option value="${m.name}">${m.name} (Stock: ${m.stock} units)</option>`;
  });

  // Trigger form field change calculations
  calculateBedPreview();
}

// Medicine Change Handlers
window.handleMedicineChange = function() {
  const medName = document.getElementById("form-medicine-select").value;
  const currentStockEl = document.getElementById("form-current-medicine-stock");
  if (!medName) {
    currentStockEl.innerText = "Current Stock: --";
    return;
  }
  const meds = stateMedicines[selectedCentreId] || [];
  const med = meds.find(m => m.name === medName);
  if (med) {
    currentStockEl.innerText = `Current Stock: ${med.stock} units (Min Buffer: ${med.minStock})`;
  } else {
    currentStockEl.innerText = "Current Stock: --";
  }
};

// Calculate bed previews live
window.calculateBedPreview = function() {
  const oldTotal = parseInt(document.getElementById("form-old-total-beds").value) || 0;
  const oldOccupied = parseInt(document.getElementById("form-old-occupied-beds").value) || 0;
  
  const installed = parseInt(document.getElementById("form-installed-beds").value) || 0;
  const removed = parseInt(document.getElementById("form-removed-beds").value) || 0;
  const newOccupied = parseInt(document.getElementById("form-new-occupied-beds").value) || 0;

  const newTotal = oldTotal + installed - removed;
  const newAvailable = newTotal - newOccupied;

  const previewEl = document.getElementById("bed-calc-preview");
  
  if (installed < 0 || removed < 0 || newOccupied < 0) {
    previewEl.innerHTML = `<span style="color:#b91c1c; font-weight:700;">⚠ Bed inputs cannot be negative.</span>`;
    return;
  }

  if (newOccupied > newTotal) {
    previewEl.innerHTML = `<span style="color:#b91c1c; font-weight:700;">⚠ Error: Occupied beds (${newOccupied}) cannot be greater than new calculated total beds (${newTotal}).</span>`;
    return;
  }

  let text = `<strong>Calculated New Totals:</strong><br>`;
  text += `New Total Beds: ${oldTotal} → <strong>${newTotal}</strong><br>`;
  text += `New Occupied Beds: ${oldOccupied} → <strong>${newOccupied}</strong><br>`;
  text += `New Available Beds: ${newTotal - oldOccupied} → <strong>${newAvailable}</strong>`;
  previewEl.innerHTML = text;
};

// Doctor Shift Logic
window.handleDoctorActionChange = function() {
  const action = document.getElementById("form-doctor-action").value;
  const checkInGroup = document.getElementById("doctor-checkin-group");
  const checkOutGroup = document.getElementById("doctor-checkout-group");

  if (action === "check_in") {
    checkInGroup.style.display = "block";
    checkOutGroup.style.display = "none";
    // Set current time as placeholder or value
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    document.getElementById("form-checkin-time").value = `${hrs}:${mins}`;
  } else if (action === "check_out") {
    checkInGroup.style.display = "none";
    checkOutGroup.style.display = "block";
    // Set current time as placeholder or value
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    document.getElementById("form-checkout-time").value = `${hrs}:${mins}`;
  } else {
    checkInGroup.style.display = "none";
    checkOutGroup.style.display = "none";
  }
};

// Live description prefill helper for checkbox
window.handleProofCheckboxChange = function() {
  const isChecked = document.getElementById("form-proof-checkbox").checked;
  const updateTypeEl = document.getElementById("form-photo-update-type");
  const descEl = document.getElementById("form-photo-description");
  
  if (isChecked) {
    updateTypeEl.value = "new_bed_installed";
    if (!descEl.value.trim()) {
      descEl.value = "Proof photo showing newly installed bed setup.";
    }
  } else {
    updateTypeEl.value = "general_update";
  }
};

// Convert uploaded photos
window.handlePhotoUpload = function(event) {
  const files = event.target.files;
  const previewContainer = document.getElementById("thumbnail-preview-container");
  
  if (!files || files.length === 0) return;

  Array.from(files).forEach(file => {
    // Validate image files only
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      alert(`Invalid format: ${file.name}. Only JPG, JPEG, PNG, and WEBP formats are accepted as proof.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      const base64Data = e.target.result;
      const photoId = generateId("IMG");

      const photoObj = {
        imageId: photoId,
        fileName: file.name,
        fileType: file.type,
        base64Data: base64Data,
        uploadedAt: new Date().toISOString()
      };

      tempUploadedPhotos.push(photoObj);
      renderThumbnails();
    };
    reader.readAsDataURL(file);
  });
};

function renderThumbnails() {
  const container = document.getElementById("thumbnail-preview-container");
  container.innerHTML = "";

  if (tempUploadedPhotos.length === 0) {
    container.innerHTML = `<span class="empty-text">No files selected.</span>`;
    return;
  }

  tempUploadedPhotos.forEach((photo, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "thumbnail-wrapper";
    wrapper.innerHTML = `
      <img src="${photo.base64Data}" class="thumbnail-img" alt="${photo.fileName}" />
      <button type="button" class="remove-thumb-btn" onclick="removeThumbnail(${index})">×</button>
    `;
    container.appendChild(wrapper);
  });
}

window.removeThumbnail = function(index) {
  tempUploadedPhotos.splice(index, 1);
  renderThumbnails();
};

// General Textnote limit updater
window.handleNoteInput = function() {
  const val = document.getElementById("form-update-note").value;
  const countEl = document.getElementById("note-char-count");
  countEl.innerText = `${val.length} / 500 characters`;
};

// Reset Update Form fields
function resetUpdateForm() {
  document.getElementById("form-installed-beds").value = "0";
  document.getElementById("form-removed-beds").value = "0";
  document.getElementById("form-new-occupied-beds").value = "0";
  document.getElementById("form-doctor-select").value = "";
  document.getElementById("form-doctor-action").value = "";
  document.getElementById("form-checkin-time").value = "";
  document.getElementById("form-checkout-time").value = "";
  document.getElementById("doctor-checkin-group").style.display = "none";
  document.getElementById("doctor-checkout-group").style.display = "none";
  document.getElementById("form-medicine-select").value = "";
  document.getElementById("form-medicine-action").value = "";
  document.getElementById("form-medicine-quantity").value = "";
  document.getElementById("form-current-medicine-stock").innerText = "Current Stock: --";
  document.getElementById("form-photo-upload-input").value = "";
  document.getElementById("form-photo-description").value = "";
  document.getElementById("form-photo-update-type").value = "general_update";
  document.getElementById("form-proof-checkbox").checked = false;
  document.getElementById("form-update-note").value = "";
  document.getElementById("note-char-count").innerText = "0 / 500 characters";
  
  tempUploadedPhotos = [];
  renderThumbnails();
  populateFormFields(selectedCentreId);
}

// Collapsible Payload Trigger Toggle
window.toggleCollapsible = function() {
  const trigger = document.getElementById("payload-trigger");
  const content = document.getElementById("payload-content");
  trigger.classList.toggle("active");
  if (content.style.display === "block") {
    content.style.display = "none";
  } else {
    content.style.display = "block";
  }
};

// Save health centre state changes & log update transactions
window.submitHealthCentreUpdate = function(event) {
  event.preventDefault();

  const centre = stateCentres.find(c => c.id === selectedCentreId);
  if (!centre) {
    alert("Please select a valid health centre first.");
    return;
  }

  // --- Validate and Extract Bed Changes ---
  const installedBeds = parseInt(document.getElementById("form-installed-beds").value) || 0;
  const removedBeds = parseInt(document.getElementById("form-removed-beds").value) || 0;
  const newOccupiedBeds = parseInt(document.getElementById("form-new-occupied-beds").value) || 0;

  if (installedBeds < 0 || removedBeds < 0 || newOccupiedBeds < 0) {
    alert("Bed counts cannot be negative numbers.");
    return;
  }

  const calculatedTotalBeds = centre.totalBeds + installedBeds - removedBeds;
  if (newOccupiedBeds > calculatedTotalBeds) {
    alert(`Validation Failed: Occupied beds (${newOccupiedBeds}) cannot exceed the calculated total beds (${calculatedTotalBeds}).`);
    return;
  }

  // Check if Bed properties changed
  const oldTotalBeds = centre.totalBeds;
  const oldOccupiedBeds = centre.occupiedBeds;
  const oldAvailableBeds = centre.availableBeds;

  const bedChanged = (installedBeds > 0 || removedBeds > 0 || newOccupiedBeds !== oldOccupiedBeds);


  // --- Validate and Extract Doctor Attendance Changes ---
  const selectedDoctorId = document.getElementById("form-doctor-select").value;
  const doctorAction = document.getElementById("form-doctor-action").value;
  const checkInTime = document.getElementById("form-checkin-time").value;
  const checkOutTime = document.getElementById("form-checkout-time").value;

  let doctorUpdatedObj = null;
  let doctorUpdateLog = null;
  const doctorsList = stateDoctors[selectedCentreId] || [];

  if (selectedDoctorId) {
    const doctor = doctorsList.find(d => d.id === selectedDoctorId);
    if (!doctor) {
      alert("Invalid doctor selection.");
      return;
    }

    if (!doctorAction) {
      alert("Please specify a clinic action (Check In or Check Out) for the selected doctor.");
      return;
    }

    if (doctorAction === "check_in") {
      if (!checkInTime) {
        alert("Check-in time is required when marking a doctor as checked-in.");
        return;
      }
      if (doctor.isPresent) {
        alert(`${doctor.name} is already checked in and marked present in this health centre.`);
        return;
      }
      doctorUpdatedObj = doctor;
      doctorUpdateLog = {
        doctorName: doctor.name,
        action: "check_in",
        checkInTime: checkInTime,
        checkOutTime: null,
        doctorsPresentBefore: centre.doctorsPresent,
        doctorsPresentAfter: centre.doctorsPresent + 1
      };
    } else if (doctorAction === "check_out") {
      if (!checkOutTime) {
        alert("Check-out time is required when marking a doctor as checked-out.");
        return;
      }
      if (!doctor.isPresent) {
        alert(`${doctor.name} is currently absent/out-of-shift. Cannot perform a checkout.`);
        return;
      }
      doctorUpdatedObj = doctor;
      doctorUpdateLog = {
        doctorName: doctor.name,
        action: "check_out",
        checkInTime: null,
        checkOutTime: checkOutTime,
        doctorsPresentBefore: centre.doctorsPresent,
        doctorsPresentAfter: Math.max(0, centre.doctorsPresent - 1)
      };
    }
  }


  // --- Validate and Extract Medicine Stock Changes ---
  const selectedMedName = document.getElementById("form-medicine-select").value;
  const medAction = document.getElementById("form-medicine-action").value;
  const medQty = parseInt(document.getElementById("form-medicine-quantity").value) || 0;

  let medicineUpdateLog = null;
  const medsList = stateMedicines[selectedCentreId] || [];
  let matchedMedObj = null;

  if (selectedMedName) {
    matchedMedObj = medsList.find(m => m.name === selectedMedName);
    if (!matchedMedObj) {
      alert("Invalid medicine selected.");
      return;
    }

    if (!medAction) {
      alert("Please specify the dispensary action for the selected medicine.");
      return;
    }

    if (medQty <= 0) {
      alert("Please specify a medicine transaction quantity greater than 0.");
      return;
    }

    let calculatedStock = matchedMedObj.stock;
    if (medAction === "issued") {
      if (medQty > matchedMedObj.stock) {
        alert(`Insufficient Stock: Cannot dispense ${medQty} units. Only ${matchedMedObj.stock} units are in stock.`);
        return;
      }
      calculatedStock = matchedMedObj.stock - medQty;
    } else if (medAction === "received") {
      calculatedStock = matchedMedObj.stock + medQty;
    } else if (medAction === "removed") {
      if (medQty > matchedMedObj.stock) {
        alert(`Dispensary Error: Cannot remove ${medQty} units. Only ${matchedMedObj.stock} units are in stock.`);
        return;
      }
      calculatedStock = matchedMedObj.stock - medQty;
    }

    medicineUpdateLog = {
      medicineName: matchedMedObj.name,
      action: medAction,
      quantity: medQty,
      stockBefore: matchedMedObj.stock,
      stockAfter: calculatedStock,
      minimumStock: matchedMedObj.minStock,
      lowStock: (calculatedStock < matchedMedObj.minStock)
    };
  }


  // --- Photo Proof Verification ---
  const photoUpdateType = document.getElementById("form-photo-update-type").value;
  const photoDescription = document.getElementById("form-photo-description").value.trim();
  const photoProofArray = [];

  if (tempUploadedPhotos.length > 0) {
    tempUploadedPhotos.forEach(photo => {
      photoProofArray.push({
        imageId: photo.imageId,
        fileName: photo.fileName,
        fileType: photo.fileType,
        base64Data: photo.base64Data,
        description: photoDescription || "Proof photo attached.",
        updateType: photoUpdateType,
        uploadedAt: photo.uploadedAt
      });
    });
  }

  // Validate description if photo is uploaded
  if (tempUploadedPhotos.length > 0 && !photoDescription) {
    alert("Please provide a photo description to clarify what the image serves as proof for.");
    return;
  }


  // --- Optional Notes character length check ---
  const generalNote = document.getElementById("form-update-note").value.trim();
  if (generalNote.length > 500) {
    alert("General update note must be within the 500 character limit.");
    return;
  }


  // Verify if ANY change was made
  if (!bedChanged && !doctorUpdatedObj && !matchedMedObj && photoProofArray.length === 0 && !generalNote) {
    alert("No changes detected. Please modify the forms, add an attendance log, update medicine, or attach photos to submit an update.");
    return;
  }


// --- COMMIT TO FLASK BACKEND ---
  const newUpdateId = generateId("UPD");
  const updateRecord = {
    updateId: newUpdateId,
    healthCentre: { id: centre.id, name: centre.name, type: centre.type, district: centre.district },
    timestamp: new Date().toISOString(),
    bedUpdate: bedChanged ? {
      oldTotalBeds, newBedsInstalled: installedBeds, bedsRemoved: removedBeds, newTotalBeds: calculatedTotalBeds,
      oldOccupiedBeds, newOccupiedBeds, oldAvailableBeds, newAvailableBeds: calculatedTotalBeds - newOccupiedBeds
    } : null,
    doctorUpdate: doctorUpdateLog,
    medicineUpdate: medicineUpdateLog,
    photoProof: photoProofArray,
    additionalNote: generalNote || null,
    aiInstructions: {
      task: "Analyze the health centre update, verify changes using photo proof where available, identify shortages or operational risks, and return status.",
      requiredOutput: {
        status: "GOOD | NEEDS_ATTENTION | CRITICAL",
        summary: "string",
        detectedChanges: ["string"],
        issues: ["string"],
        recommendedActions: ["string"]
      }
    }
  };

  fetch('http://localhost:5000/api/updates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateRecord)
  })
  .then(res => {
    if (!res.ok) throw new Error("Failed to save to database");
    return res.json();
  })
  .then(() => {
    stateUpdates.unshift(updateRecord);
    // Refresh full app state immediately from MySQL
    loadState(); 
    resetUpdateForm();
    
    // Show summary output cards
    const summaryCard = document.getElementById("summary-output-card");
    const summaryList = document.getElementById("summary-output-list");
    summaryList.innerHTML = "";

    if (doctorUpdateLog) {
      summaryList.innerHTML += `<li>Doctor status updated: ${doctorUpdateLog.doctorName}</li>`;
    }
    if (bedChanged) {
      summaryList.innerHTML += `<li>Beds updated: ${oldTotalBeds} → ${calculatedTotalBeds}</li>`;
    }
    if (medicineUpdateLog) {
      summaryList.innerHTML += `<li>Medicine stock updated: ${medicineUpdateLog.medicineName}</li>`;
    }
    if (photoProofArray.length > 0) {
      summaryList.innerHTML += `<li>Uploaded ${photoProofArray.length} proof photo(s)</li>`;
    }
    
    summaryCard.style.display = "block";
    document.getElementById("gemini-json-card").style.display = "block";
    document.getElementById("gemini-payload-pre").innerText = JSON.stringify(updateRecord, null, 2);
    summaryCard.scrollIntoView({ behavior: 'smooth' });
  })
  .catch(err => {
    console.error(err);
    alert("Error saving update. Check your Flask terminal server.");
  });

  // --- RENDER STRICT CHANGE SUMMARY OUTPUT ---
  const summaryCard = document.getElementById("summary-output-card");
  const summaryList = document.getElementById("summary-output-list");
  summaryList.innerHTML = "";

  let changesCount = 0;

  if (doctorUpdateLog) {
    if (doctorUpdateLog.action === "check_in") {
      summaryList.innerHTML += `<li>Doctor came: ${doctorUpdateLog.doctorName} at ${doctorUpdateLog.checkInTime}</li>`;
      summaryList.innerHTML += `<li>Doctor check-in time: ${doctorUpdateLog.checkInTime}</li>`;
    } else {
      summaryList.innerHTML += `<li>Doctor gone: ${doctorUpdateLog.doctorName} at ${doctorUpdateLog.checkOutTime}</li>`;
      summaryList.innerHTML += `<li>Doctor check-out time: ${doctorUpdateLog.checkOutTime}</li>`;
    }
    changesCount++;
  }

  if (bedChanged) {
    if (installedBeds > 0) {
      summaryList.innerHTML += `<li>New bed installed: ${installedBeds}</li>`;
    }
    if (removedBeds > 0) {
      summaryList.innerHTML += `<li>Bed removed/unavailable: ${removedBeds}</li>`;
    }
    if (newOccupiedBeds !== oldOccupiedBeds) {
      summaryList.innerHTML += `<li>Occupied beds changed: ${oldOccupiedBeds} → ${newOccupiedBeds}</li>`;
    }
    summaryList.innerHTML += `<li>Available beds changed: ${oldAvailableBeds} → ${finalAvailableBeds}</li>`;
    changesCount++;
  }

  if (medicineUpdateLog) {
    if (medicineUpdateLog.action === "issued") {
      summaryList.innerHTML += `<li>Medicine sold/issued: ${medicineUpdateLog.medicineName}, ${medicineUpdateLog.quantity} units</li>`;
    } else if (medicineUpdateLog.action === "received") {
      summaryList.innerHTML += `<li>Medicine stock received: ${medicineUpdateLog.medicineName}, ${medicineUpdateLog.quantity} units</li>`;
    } else if (medicineUpdateLog.action === "removed") {
      summaryList.innerHTML += `<li>Medicine removed: ${medicineUpdateLog.medicineName}, ${medicineUpdateLog.quantity} units</li>`;
    }

    if (medicineUpdateLog.lowStock) {
      summaryList.innerHTML += `<li>Low medicine stock warning: ${medicineUpdateLog.medicineName} has only ${medicineUpdateLog.stockAfter} units remaining</li>`;
    }
    changesCount++;
  }

  if (photoProofArray.length > 0) {
    photoProofArray.forEach(p => {
      summaryList.innerHTML += `<li>Uploaded proof photo: ${p.fileName}</li>`;
    });
    changesCount++;
  }

  if (generalNote) {
    summaryList.innerHTML += `<li>Additional update note: "${generalNote}"</li>`;
  }

  summaryCard.style.display = "block";

  // --- RENDER GEMINI READY DATA ---
  const geminiCard = document.getElementById("gemini-json-card");
  const geminiPre = document.getElementById("gemini-payload-pre");
  
  geminiPre.innerText = JSON.stringify(updateRecord, null, 2);
  geminiCard.style.display = "block";

  // Reset form inputs and refresh page state
  resetUpdateForm();
  renderApp();
  
  // Scroll to summary
  summaryCard.scrollIntoView({ behavior: 'smooth' });
};

// Render Update History List
window.renderUpdateHistory = function() {
  const container = document.getElementById("history-table-body");
  container.innerHTML = "";

  // Get active filters
  const filterCentre = document.getElementById("filter-centre").value;
  const filterType = document.getElementById("filter-type").value;
  const filterStatus = document.getElementById("filter-status").value;

  let filteredUpdates = stateUpdates;

  if (filterCentre) {
    filteredUpdates = filteredUpdates.filter(u => u.healthCentre.id === filterCentre);
  }

  if (filterType) {
    filteredUpdates = filteredUpdates.filter(u => {
      if (filterType === "bed" && u.bedUpdate) return true;
      if (filterType === "doctor" && u.doctorUpdate) return true;
      if (filterType === "medicine" && u.medicineUpdate) return true;
      if (filterType === "photo" && u.photoProof && u.photoProof.length > 0) return true;
      return false;
    });
  }

  if (filterStatus) {
    filteredUpdates = filteredUpdates.filter(u => {
      // status can be computed by looking at the health centre status computed when saving
      const centreObj = stateCentres.find(c => c.id === u.healthCentre.id);
      if (!centreObj) return false;
      const statusScore = computeCentreStatus(centreObj);
      return statusScore.status === filterStatus;
    });
  }

  if (filteredUpdates.length === 0) {
    container.innerHTML = `<tr><td colspan="7" class="empty-text" style="text-align:center; padding: 2rem;">No historical health update records found matching selection.</td></tr>`;
    return;
  }

  filteredUpdates.forEach(u => {
    const d = new Date(u.timestamp);
    const dateFormatted = d.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });

    // Compute status of centre at that time
    const centreObj = stateCentres.find(c => c.id === u.healthCentre.id);
    const statusScore = centreObj ? computeCentreStatus(centreObj) : { status: "GOOD", badgeClass: "badge-good" };

    // Get primary actions
    const types = [];
    if (u.bedUpdate) types.push("Bed Setup");
    if (u.doctorUpdate) types.push("Doctor Attendance");
    if (u.medicineUpdate) types.push("Dispensary Medicine");
    if (u.photoProof && u.photoProof.length > 0) types.push("Proof Photo");

    const proofStr = (u.photoProof && u.photoProof.length > 0) 
      ? `🖼 (${u.photoProof.length} proof)` 
      : "No files";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="font-family:monospace; font-weight:700;">${u.updateId}</td>
      <td>${dateFormatted}</td>
      <td style="font-weight:600;">${u.healthCentre.name}</td>
      <td>${types.join(", ")}</td>
      <td style="color:var(--text-muted);">Health Update Officer</td>
      <td><span class="badge ${statusScore.badgeClass}">${statusScore.status}</span></td>
      <td>${proofStr}</td>
      <td>
        <button class="btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.75rem;" onclick="viewUpdateDetails('${u.updateId}')">View Details</button>
      </td>
    `;
    container.appendChild(tr);
  });
};

// Render filters health centres selection
function populateHistoryFilters() {
  const filterSelect = document.getElementById("filter-centre");
  filterSelect.innerHTML = `<option value="">-- All Health Centres --</option>`;
  stateCentres.forEach(c => {
    filterSelect.innerHTML += `<option value="${c.id}">${c.name}</option>`;
  });
}

// Modal View Details
window.viewUpdateDetails = function(updateId) {
  const update = stateUpdates.find(u => u.updateId === updateId);
  if (!update) return;

  const modal = document.getElementById("update-details-modal");
  const modalBody = document.getElementById("modal-details-body");
  
  let html = "";

  // 1. Health Centre Details
  html += `
    <div class="modal-section" style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem;">
      <h4>Health Facility Information</h4>
      <div class="modal-kv"><span class="modal-key">ID/Code:</span><span class="modal-val">${update.healthCentre.id}</span></div>
      <div class="modal-kv"><span class="modal-key">Name:</span><span class="modal-val">${update.healthCentre.name}</span></div>
      <div class="modal-kv"><span class="modal-key">Facility Type:</span><span class="modal-val">${update.healthCentre.type}</span></div>
      <div class="modal-kv"><span class="modal-key">District:</span><span class="modal-val">${update.healthCentre.district}</span></div>
      <div class="modal-kv"><span class="modal-key">Update Logged:</span><span class="modal-val">${new Date(update.timestamp).toLocaleString("en-IN")} IST</span></div>
    </div>
  `;

  // 2. Bed Update Details
  if (update.bedUpdate) {
    const bu = update.bedUpdate;
    html += `
      <div class="modal-section" style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-top: 0.75rem;">
        <h4>Bed Management Details</h4>
        <div class="modal-kv"><span class="modal-key">Beds Installed:</span><span class="modal-val">+${bu.newBedsInstalled} beds</span></div>
        <div class="modal-kv"><span class="modal-key">Beds Removed:</span><span class="modal-val">-${bu.bedsRemoved} beds</span></div>
        <div class="modal-kv"><span class="modal-key">Total Beds Trend:</span><span class="modal-val">${bu.oldTotalBeds} → ${bu.newTotalBeds} beds</span></div>
        <div class="modal-kv"><span class="modal-key">Occupied Beds Trend:</span><span class="modal-val">${bu.oldOccupiedBeds} → ${bu.newOccupiedBeds} occupied</span></div>
        <div class="modal-kv"><span class="modal-key">Available Beds Trend:</span><span class="modal-val">${bu.oldAvailableBeds} → ${bu.newAvailableBeds} available</span></div>
      </div>
    `;
  }

  // 3. Doctor Update Details
  if (update.doctorUpdate) {
    const du = update.doctorUpdate;
    const actionLabel = du.action === "check_in" ? "CHECK IN (MARK PRESENT)" : "CHECK OUT (MARK ABSENT)";
    html += `
      <div class="modal-section" style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-top: 0.75rem;">
        <h4>Clinician Duty Logs</h4>
        <div class="modal-kv"><span class="modal-key">Doctor:</span><span class="modal-val">${du.doctorName}</span></div>
        <div class="modal-kv"><span class="modal-key">Duty Shift Action:</span><span class="modal-val" style="font-weight:700; color:var(--primary-color);">${actionLabel}</span></div>
        ${du.checkInTime ? `<div class="modal-kv"><span class="modal-key">Check In Time:</span><span class="modal-val">${du.checkInTime}</span></div>` : ""}
        ${du.checkOutTime ? `<div class="modal-kv"><span class="modal-key">Check Out Time:</span><span class="modal-val">${du.checkOutTime}</span></div>` : ""}
        <div class="modal-kv"><span class="modal-key">Clinician Attendance Trend:</span><span class="modal-val">${du.doctorsPresentBefore} → ${du.doctorsPresentAfter} present</span></div>
      </div>
    `;
  }

  // 4. Medicine Update Details
  if (update.medicineUpdate) {
    const mu = update.medicineUpdate;
    let actionTxt = "";
    if (mu.action === "issued") actionTxt = "Sold / Issued to Patients";
    else if (mu.action === "received") actionTxt = "New Batch Stocks Received";
    else if (mu.action === "removed") actionTxt = "Expired / Damaged Stocks Disposed";

    html += `
      <div class="modal-section" style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-top: 0.75rem;">
        <h4>Pharmacy Stock Transactions</h4>
        <div class="modal-kv"><span class="modal-key">Medicine:</span><span class="modal-val">${mu.medicineName}</span></div>
        <div class="modal-kv"><span class="modal-key">Dispensary Action:</span><span class="modal-val" style="font-weight:600;">${actionTxt}</span></div>
        <div class="modal-kv"><span class="modal-key">Quantity:</span><span class="modal-val">${mu.quantity} units</span></div>
        <div class="modal-kv"><span class="modal-key">Stock Level Trend:</span><span class="modal-val">${mu.stockBefore} → ${mu.stockAfter} units</span></div>
        <div class="modal-kv"><span class="modal-key">Stock Status:</span><span class="modal-val">${mu.lowStock ? '<strong style="color:#b91c1c;">⚠ Low Stock Alert Warning</strong>' : 'Normal Stock Levels'}</span></div>
      </div>
    `;
  }

  // 5. Photo proof details
  if (update.photoProof && update.photoProof.length > 0) {
    html += `
      <div class="modal-section" style="border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-top: 0.75rem;">
        <h4>Uploaded Audit Photo Proof (${update.photoProof.length})</h4>
        <div class="thumbnail-preview-container" style="margin-bottom:0.5rem;">
    `;
    update.photoProof.forEach(p => {
      html += `
        <div style="border:1px solid var(--border-color); padding:0.25rem; border-radius:4px; max-width: 140px;">
          <img src="${p.base64Data}" style="width:100%; height:100px; object-fit:cover; border-radius:3px;" />
          <div style="font-size:0.65rem; color:var(--text-muted); word-break:break-all; margin-top:0.25rem;">${p.fileName}</div>
        </div>
      `;
    });
    html += `
        </div>
        <div class="modal-kv"><span class="modal-key">Verification Note:</span><span class="modal-val">${update.photoProof[0].description}</span></div>
        <div class="modal-kv"><span class="modal-key">Proof Category Type:</span><span class="modal-val" style="font-family:monospace;">${update.photoProof[0].updateType}</span></div>
      </div>
    `;
  }

  // 6. Additional Note
  if (update.additionalNote) {
    html += `
      <div class="modal-section" style="margin-top: 0.75rem;">
        <h4>Additional Updates Notes & Remarks</h4>
        <p style="padding:0.5rem; background-color:#f8fafc; border-radius:4px; font-style:italic;">"${update.additionalNote}"</p>
      </div>
    `;
  }

  modalBody.innerHTML = html;
  modal.style.display = "flex";
};

window.closeUpdateDetailsModal = function() {
  document.getElementById("update-details-modal").style.display = "none";
};

// Render the selected health centre details on status panel
function renderSelectedCentreStatus() {
  const centre = stateCentres.find(c => c.id === selectedCentreId);
  if (!centre) return;

  const score = computeCentreStatus(centre);

  // Set header / title of current status card
  document.getElementById("current-centre-title").innerText = centre.name;
  document.getElementById("current-centre-sub").innerText = `${centre.type} • ID: ${centre.id} • District: ${centre.district}`;
  
  // Set badge
  const badgeEl = document.getElementById("current-centre-status-badge");
  badgeEl.className = `badge ${score.badgeClass}`;
  badgeEl.innerText = score.status;

  // Set values
  document.getElementById("curr-total-beds").innerText = centre.totalBeds;
  document.getElementById("curr-occupied-beds").innerText = centre.occupiedBeds;
  document.getElementById("curr-available-beds").innerText = centre.availableBeds;
  
  const bedPct = ((centre.occupiedBeds / centre.totalBeds) * 100) || 0;
  document.getElementById("curr-bed-pct").innerText = `${bedPct.toFixed(1)}% occupied`;

  document.getElementById("curr-total-docs").innerText = centre.doctorCount;
  document.getElementById("curr-present-docs").innerText = centre.doctorsPresent;
  
  const docPct = ((centre.doctorsPresent / centre.doctorCount) * 100) || 0;
  document.getElementById("curr-doc-pct").innerText = `${docPct.toFixed(1)}% present`;

  // Display Medicine Stock Summary
  const meds = stateMedicines[centre.id] || [];
  const medContainer = document.getElementById("curr-medicine-summary");
  medContainer.innerHTML = "";

  meds.forEach(m => {
    let stockBadge = `<span style="font-weight:700; color:#166534;">${m.stock} units</span>`;
    if (m.stock === 0) {
      stockBadge = `<span style="font-weight:800; color:#b91c1c;">STOCKOUT (0)</span>`;
    } else if (m.stock < m.minStock) {
      stockBadge = `<span style="font-weight:700; color:#b45309;">LOW (${m.stock})</span>`;
    }

    medContainer.innerHTML += `
      <div style="display:flex; justify-content:space-between; font-size:0.8rem; border-bottom:1px solid #f1f5f9; padding: 0.25rem 0;">
        <span>
          ${m.name} 
          ${m.isEssential ? '<span style="font-size:0.65rem; background-color:#eff6ff; color:#1d4ed8; font-weight:700; padding:0.1rem 0.25rem; border-radius:3px; margin-left:0.25rem;">ESSENTIAL</span>' : ''}
        </span>
        ${stockBadge}
      </div>
    `;
  });

  // Last Updated timestamp
  const d = new Date(centre.lastUpdated);
  document.getElementById("curr-last-updated-text").innerText = d.toLocaleString("en-IN") + " IST";

  // Display active warnings/alerts inside current status card
  const alertContainer = document.getElementById("current-centre-alerts-container");
  alertContainer.innerHTML = "";
  if (score.status !== "GOOD") {
    alertContainer.innerHTML = `
      <div class="alert-box ${score.alertClass}">
        <div style="font-weight:700;">⚠ Facility Deficit Alerts:</div>
        <ul style="list-style-type:circle; margin-left:1.5rem; font-size:0.75rem;">
          ${score.issues.map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    `;
  } else {
    alertContainer.innerHTML = `
      <div class="alert-box alert-good">
        <span>✔ All clinical personnel shifts, bedding setups, and dispensary medicine buffer margins are fully optimal.</span>
      </div>
    `;
  }
}

// Master UI render trigger
function renderApp() {
  // Update sidebar centre list
  handleSearch();

  // Selected centre status
  renderSelectedCentreStatus();

  // Populate form options
  populateFormFields(selectedCentreId);

  // History lists
  populateHistoryFilters();
  renderUpdateHistory();
}

// Page load initialization
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  startClock();
  renderApp();
  
  // Set up event listeners for filters
  document.getElementById("filter-centre").onchange = renderUpdateHistory;
  document.getElementById("filter-type").onchange = renderUpdateHistory;
  document.getElementById("filter-status").onchange = renderUpdateHistory;
});
