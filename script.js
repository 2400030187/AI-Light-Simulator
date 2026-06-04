const mirror = document.getElementById("mirror");

const angleSlider = document.getElementById("angleSlider");
const lightSlider = document.getElementById("lightSlider");
const objectSlider = document.getElementById("objectSlider");

const angleInput = document.getElementById("angleInput");
const lightInput = document.getElementById("lightInput");
const objectInput = document.getElementById("objectInput");

const incident = document.getElementById("incident");
const reflected = document.getElementById("reflected");
const normal = document.getElementById("normal");

const object = document.getElementById("object");
const shadow = document.getElementById("shadow");

const aiText = document.getElementById("aiText");
const mirrorType = document.getElementById("mirrorType");

// shadow value display
const shadowValue = document.getElementById("shadowValue");

/* TYPEWRITER EFFECT */
function typeWriter(element, text, speed = 25) {
  element.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

/* SYNC */
angleSlider.oninput = () => {
  angleInput.value = angleSlider.value;
  updateRays();
};

angleInput.oninput = () => {
  angleSlider.value = angleInput.value;
  updateRays();
};

lightSlider.oninput = objectSlider.oninput = () => {
  lightInput.value = lightSlider.value;
  objectInput.value = objectSlider.value;
  updateAll();
};

lightInput.oninput = () => {
  lightSlider.value = lightInput.value;
  updateAll();
};

objectInput.oninput = () => {
  objectSlider.value = objectInput.value;
  updateAll();
};

/* UPDATE */
function updateAll() {
  object.style.left = objectSlider.value + "px";
  document.getElementById("light").style.left = lightSlider.value + "px";
  shadow.style.left = objectSlider.value + "px";

  updateRays();
  updateShadow();
}

/* RAYS */
function updateRays() {
  let a = Number(angleSlider.value);
  incident.style.transform = `rotate(${-a}deg)`;
  reflected.style.transform = `rotate(${a}deg)`;
}

/* SHADOW (UPDATED - MORE REALISTIC) */
/* SHADOW (TEST CASE BASED) */
function updateShadow() {
  let lightPos = Number(lightSlider.value);
  let objectPos = Number(objectSlider.value);

  let distance = Math.abs(lightPos - objectPos);

  let shadowLength;

  if (distance >= 300) {
    shadowLength = 220; // Long shadow
  } else if (distance >= 200) {
    shadowLength = 170; // Medium-long shadow
  } else if (distance >= 100) {
    shadowLength = 120; // Medium shadow
  } else {
    shadowLength = 70; // Small shadow
  }

  let direction = lightPos > objectPos ? -1 : 1;

  shadow.style.height = shadowLength + "px";

  shadow.style.transform = `translateX(${direction * shadowLength * 0.2}px)`;

  if (shadowValue) {
    shadowValue.innerText = shadowLength;
  }

  return shadowLength;
}
/* MIRROR */
mirrorType.onchange = () => {
  mirror.className = mirrorType.value;
};

/* AI FUNCTIONS */
function explainPhysics() {
  let angle = Number(angleSlider.value);
  let lightPos = Number(lightSlider.value);
  let objectPos = Number(objectSlider.value);

  let mirrorSelected = mirrorType.value;

  let shadowLength = updateShadow();

  let text = "";

  if (mirrorSelected === "plane") {
    text =
      `Plane Mirror Analysis:\n\n` +
      `The angle of incidence is ${angle}°. ` +
      `According to the Law of Reflection, the angle of reflection is also ${angle}°. ` +
      `The incident ray strikes the mirror at the point of incidence and reflects symmetrically about the normal line. `;
  } else if (mirrorSelected === "concave") {
    text =
      `Concave Mirror Analysis:\n\n` +
      `The angle of incidence is ${angle}°. ` +
      `A concave mirror converges reflected light rays toward a focal point. ` +
      `This type of mirror can form enlarged images when objects are placed near the mirror. `;
  } else {
    text =
      `Convex Mirror Analysis:\n\n` +
      `The angle of incidence is ${angle}°. ` +
      `A convex mirror diverges reflected light rays outward. ` +
      `It provides a wider field of view and forms virtual images. `;
  }

  text +=
    `\n\nLight Position: ${lightPos}px` +
    `\nObject Position: ${objectPos}px` +
    `\nEstimated Shadow Length: ${shadowLength}px`;

  typeWriter(aiText, text);
}

function predictOutcome() {
  let angle = Number(angleSlider.value);

  let mirrorSelected = mirrorType.value;

  let shadowLength = updateShadow();

  let prediction = "";

  if (shadowLength >= 220) {
    prediction +=
      "A long shadow is expected because the object is far from the light source. ";
  } else if (shadowLength >= 170) {
    prediction +=
      "A medium-long shadow is expected due to the moderate separation between the light source and object. ";
  } else if (shadowLength >= 120) {
    prediction += "A medium-sized shadow is expected. ";
  } else {
    prediction +=
      "A short shadow is expected because the object is close to the light source. ";
  }

  if (angle > 60) {
    prediction += `Since the angle is ${angle}°, the reflected ray will be highly inclined away from the normal line. `;
  } else if (angle < 20) {
    prediction += `Since the angle is ${angle}°, the reflected ray will remain close to the normal line. `;
  } else {
    prediction += `At ${angle}°, a standard reflection pattern will be observed. `;
  }

  if (mirrorSelected === "concave") {
    prediction +=
      "The concave mirror will concentrate reflected rays toward its focal region.";
  } else if (mirrorSelected === "convex") {
    prediction +=
      "The convex mirror will spread reflected rays outward and increase the viewing area.";
  } else {
    prediction +=
      "The plane mirror will maintain equal angles of incidence and reflection.";
  }

  typeWriter(aiText, "Prediction: " + prediction);
}

/* RESET */
function resetSimulation() {
  angleSlider.value = 45;
  lightSlider.value = 250;
  objectSlider.value = 300;

  angleInput.value = 45;
  lightInput.value = 250;
  objectInput.value = 300;

  mirror.className = "plane";

  updateAll();
}

/* THEME */
function changeTheme() {
  document.body.classList.toggle("dark");
}

/* INIT */
mirror.className = "plane";
updateAll();
