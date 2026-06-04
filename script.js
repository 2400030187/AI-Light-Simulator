/* ===================================
   GET HTML ELEMENTS
=================================== */

const angleSlider = document.getElementById("angleSlider");
const lightSlider = document.getElementById("lightSlider");
const objectSlider = document.getElementById("objectSlider");
const mirrorType = document.getElementById("mirrorType");

const angleValue = document.getElementById("angleValue");
const lightValue = document.getElementById("lightValue");
const objectValue = document.getElementById("objectValue");

const light = document.getElementById("light");
const incident = document.getElementById("incident");
const reflected = document.getElementById("reflected");
const mirror = document.getElementById("mirror");

const objectBox = document.getElementById("object");
const shadow = document.getElementById("shadow");

const angle1 = document.getElementById("angle1");
const angle2 = document.getElementById("angle2");

const shadowInfo = document.getElementById("shadowInfo");

/* ===================================
   EVENT LISTENERS
=================================== */

angleSlider.addEventListener("input", updateSimulation);
lightSlider.addEventListener("input", updateSimulation);
objectSlider.addEventListener("input", updateSimulation);
mirrorType.addEventListener("change", updateSimulation);

/* ===================================
   MAIN SIMULATION
=================================== */

function updateSimulation() {
  let angle = parseInt(angleSlider.value);

  let lightPos = parseInt(lightSlider.value);

  let objectPos = parseInt(objectSlider.value);

  /* Display Values */

  angleValue.innerText = angle;

  lightValue.innerText = lightPos;

  objectValue.innerText = objectPos;

  angle1.innerText = angle + "°";

  angle2.innerText = angle + "°";

  /* Move Light */

  light.style.left = lightPos + "px";

  /* Reflection */

  incident.style.transform = `rotate(${angle}deg)`;

  reflected.style.transform = `rotate(${-angle}deg)`;

  /* Mirror Selection */

  mirror.innerText = mirrorType.value;

  if (mirrorType.value === "Plane Mirror") {
    mirror.style.borderRadius = "0px";
    mirror.style.width = "250px";
  } else if (mirrorType.value === "Concave Mirror") {
    mirror.style.borderRadius = "80px";
    mirror.style.width = "220px";
  } else {
    mirror.style.borderRadius = "120px";
    mirror.style.width = "280px";
  }

  /* Move Object */

  objectBox.style.left = objectPos + "px";

  /* ===============================
       SHADOW CALCULATIONS
    =============================== */

  let distance = Math.abs(lightPos - objectPos);

  let shadowLength = 100 + distance * 0.6;

  shadow.style.width = shadowLength + "px";

  /* Shadow Direction */

  if (lightPos < objectPos) {
    shadow.style.left = objectPos + 20 + "px";
  } else {
    shadow.style.left = objectPos - shadowLength + 60 + "px";
  }

  /* Shadow Darkness */

  let opacity = 0.8 - distance / 1000;

  if (opacity < 0.2) {
    opacity = 0.2;
  }

  shadow.style.opacity = opacity;

  /* Shadow Length Display */

  shadowInfo.innerHTML = "Shadow Length: " + shadowLength.toFixed(0) + " px";
}

/* ===================================
   AI EXPLANATION
=================================== */

function explainPhysics() {
  let angle = parseInt(angleSlider.value);

  let lightPos = parseInt(lightSlider.value);

  let objectPos = parseInt(objectSlider.value);

  let mirrorSelected = mirrorType.value;

  let distance = Math.abs(lightPos - objectPos);

  let shadowLength = 100 + distance * 0.6;

  let mirrorExplanation = "";

  if (mirrorSelected === "Plane Mirror") {
    mirrorExplanation =
      "Plane mirrors reflect light uniformly. The angle of incidence is equal to the angle of reflection.";
  } else if (mirrorSelected === "Concave Mirror") {
    mirrorExplanation =
      "Concave mirrors curve inward and tend to focus reflected rays toward a focal point.";
  } else {
    mirrorExplanation =
      "Convex mirrors curve outward and spread reflected rays apart, creating a wider field of view.";
  }

  let shadowExplanation = "";

  if (distance < 100) {
    shadowExplanation =
      "The light source is close to the object, producing a short and dark shadow.";
  } else if (distance < 250) {
    shadowExplanation =
      "The object forms a medium-sized shadow because of the moderate distance from the light source.";
  } else {
    shadowExplanation =
      "The light source is far from the object, creating a longer shadow.";
  }

  document.getElementById("explanation").innerHTML = `
        <h2>🤖 AI Physics Tutor Report</h2>

        <h3>Current Simulation Values</h3>

        <ul>
            <li><b>Angle of Incidence:</b> ${angle}°</li>
            <li><b>Angle of Reflection:</b> ${angle}°</li>
            <li><b>Light Position:</b> ${lightPos}</li>
            <li><b>Object Position:</b> ${objectPos}</li>
            <li><b>Distance:</b> ${distance}px</li>
            <li><b>Shadow Length:</b> ${shadowLength.toFixed(0)} px</li>
            <li><b>Mirror Type:</b> ${mirrorSelected}</li>
        </ul>

        <h3>Reflection Analysis</h3>

        <p>${mirrorExplanation}</p>

        <p>
        According to the Law of Reflection,
        the angle of incidence equals the angle of reflection.
        </p>

        <p>
        Therefore:
        <b>${angle}° = ${angle}°</b>
        </p>

        <h3>Shadow Analysis</h3>

        <p>${shadowExplanation}</p>

        <p>
        Light Position = ${lightPos}
        <br>
        Object Position = ${objectPos}
        <br>
        Distance = ${distance}px
        </p>

        <h3>Learning Summary</h3>

        <p>
        The selected mirror is
        <b>${mirrorSelected}</b>.
        Light strikes the mirror at
        <b>${angle}°</b>.
        The object blocks part of the light and creates
        a shadow of approximately
        <b>${shadowLength.toFixed(0)} px</b>.
        </p>
        `;
}

/* ===================================
   AI PREDICTION
=================================== */

function predictOutcome() {
  let angle = parseInt(angleSlider.value);

  let mirrorSelected = mirrorType.value;

  let prediction = "";

  if (mirrorSelected === "Concave Mirror" && angle > 60) {
    prediction =
      "Prediction: Reflected rays may strongly converge toward the focal region.";
  } else if (mirrorSelected === "Convex Mirror") {
    prediction =
      "Prediction: Reflected rays will spread outward and cover a wider area.";
  } else {
    prediction =
      "Prediction: Reflection will remain symmetric around the normal line.";
  }

  document.getElementById("explanation").innerHTML += `
        <hr>

        <h3>🔮 AI Prediction</h3>

        <p>${prediction}</p>
        `;
}

/* ===================================
   RESET
=================================== */

function resetSimulation() {
  angleSlider.value = 45;
  lightSlider.value = 250;
  objectSlider.value = 300;

  mirrorType.value = "Plane Mirror";

  updateSimulation();

  document.getElementById("explanation").innerHTML = `
        <h2>🤖 AI Physics Tutor</h2>

        <p>
        Simulation reset successfully.
        Adjust controls and click
        AI Explain.
        </p>
        `;
}

/* ===================================
   DAY / NIGHT MODE
=================================== */

function changeTheme() {
  document.body.classList.toggle("dark");
}

/* ===================================
   INITIAL LOAD
=================================== */

updateSimulation();
