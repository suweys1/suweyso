const pages = {
  home: {
    title: "Welcome to My Home Page",
    content: "This is the home page, JavaScript."
  },
  sources: {
    title: "Sources - Code Chapters",
    content: "sources"
  },
  contact: {
    title: "Contact Me",
    content: "contact"
  }
};

// Chapter code samples
const chapterCodes = {
  chapter7: `//normal object
let person = {
    name: "sabrin",
    age: 20,
    city: "mogadhishu",
};
/console.log(person.name + " is " + person.age + " years old," + "and she life in " + person.city);/
console.log(person.name);//by DOT notation
console.log(person.age);//by DOT notation
console.log(person.city);//by DOT notation

//object by literal notation
let student = {
    name: "ubax",
    age: 19,
    major: "networking",
};
console.log(student["name"]);// by BRACKET notation
console.log(student["age"]);// by BRACKET notation
console.log(student["major"]);// by BRACKET notation

//object by constructor function
function students(name, age, major){
    this.name = name;
    this.age = age;
    this.major = major;
}

let student1 = new students("hodan", 21, "IT");
let student2 = new students("asmaa", 20, "coputer application");

console.log(student1);
console.log(student2);

//assignment object by constructor function with loop
let cars = [
    { name: "BMW", model: "C33", year: 2022 },
    { name: "Toyota", model: "Corolla", year: 2020 },
    { name: "Honda", model: "Civic", year: 2021 },
    { name: "Mercedes", model: "E300", year: 2023 }
];

for (let i = 0; i < cars.length; i++) {
    console.log(cars[i].name);
    console.log(cars[i].model);
    console.log(cars[i].year);
}


//modify object property
let Student = {
    name: "ubax",
    age: 19,
    major: "networking",
};
Student.age = 21;
Student["name"] = "rukia";
console.log(Student);


//add new property
let STudent = {
    name: "saairiin",
    age: 19,
    major: "networking",
};
STudent.nationality = "somalia";
STudent["phoneNumber"] = "611189841";
console.log(STudent);

//methods of object
let car = {
    name: "MARCEDES",
    model: "E300",
    greet: function() {
        console.log("Hello, my car name is " + this.name, "and his model is " + this.model);
    }
};
car.greet();


//for in loop
let STUdent = {
    name: "saairiin",
    age: 19,
    major: "networking",
};
for (let key in STUdent) {
    console.log(key + ": " + STUdent[key]);
}

//object.entries() loop
let STUDent = {
    name: "hodan",
    age: 20,
    major: "networking",
};
Object.entries(STUDent).forEach(function([key, value]){
    console.log(key + ": " + value);
});

//object.value()
let sTUdEnt = {
    name: "naima",
    age: 22,
    major: "networking",
};
Object.values(sTUdEnt).forEach(function(value){
    console.log(value);
});

//object.key() loop
let STUdEnt = {
    name: "sihaam",
    age: 22,
    major: "networking",
};
Object.keys(STUdEnt).forEach(function(key) {
    console.log(key + ": " + STUdEnt[key]);
});


//creating json
let Person = {
    "name": "ali",
    "age": 20,
    "major": "bussiness"
};
console.log(Person.name);
console.log(Person.age);
console.log(Person.major);

//converting json to object
let PErson = {
    "name": "ali",
    "age": 20,
    "major": "bussiness adminstrator"
};
let jsonData = '{"name": "ali", "age": 20, "major": "business adminstrator"}'
let PeRson = JSON.parse(jsonData);
console.log(PeRson);

//converting object to json
let studentObj = {
    name: "Amran",
    age: 23,
    major: "public health",
};
let jsonString = JSON.stringify(studentObj);
console.log(jsonString);`,
  chapter8: `
  /* ===== BASIC PAGE SETUP ===== */
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#f4f6f8";

/* ===== CONTAINER ===== */
const container = document.createElement("div");
container.style.padding = "20px";
document.body.appendChild(container);

/* ===== TITLE ===== */
const title = document.createElement("h1");
title.textContent = "DOM Lesson (JavaScript Only)";
title.style.color = "#2c3e50";
container.appendChild(title);

/* ===== PARAGRAPH WITH ID ===== */
const p = document.createElement("p");
p.id = "content";
p.textContent = "This paragraph is selected using getElementById.";
p.style.padding = "10px";
p.style.border = "1px solid #ccc";
container.appendChild(p);

/* ===== getElementById ===== */
const contentElement = document.getElementById("content");
contentElement.style.background = "blue";
contentElement.style.color = "white";

/* ===== ELEMENTS WITH CLASS ===== */
for (let i = 1; i <= 3; i++) {
  const box = document.createElement("div");
  box.className = "box";
  box.textContent = "Box " + i;
  box.style.margin = "10px 0";
  box.style.padding = "10px";
  box.style.background = "#ddd";
  container.appendChild(box);
}

/* ===== getElementsByClassName ===== */
const boxes = document.getElementsByClassName("box");
boxes[0].style.background = "orange";

/* ===== getElementsByTagName ===== */
const divs = document.getElementsByTagName("div");
divs[0].style.border = "2px solid black";

/* ===== querySelector ===== */
const firstBox = document.querySelector(".box");
firstBox.style.color = "red";

/* ===== querySelectorAll ===== */
const allBoxes = document.querySelectorAll(".box");
allBoxes.forEach(box => {
  box.style.borderRadius = "6px";
});

/* ===== CHANGE HTML CONTENT ===== */
contentElement.innerHTML = "<b>Text changed using innerHTML</b>";

/* ===== ATTRIBUTE EXAMPLE ===== */
const link = document.createElement("a");
link.textContent = "Visit Google";
link.href = "https://google.com";
link.target = "_blank";
container.appendChild(link);

/* ===== STYLE CHANGE ===== */
link.style.display = "block";
link.style.marginTop = "10px";
link.style.color = "green";

/* ===== CLASS NAME CHANGE ===== */
link.className = "myLink";

/* ===== CREATE ELEMENT ===== */
const newPara = document.createElement("p");
newPara.textContent = "This element is created using JavaScript.";
newPara.style.color = "purple";
container.appendChild(newPara);

/* ===== REMOVE ELEMENT ===== */
setTimeout(() => {
  newPara.remove();
}, 3000);

/* ===== REPLACE ELEMENT ===== */
const replaceP = document.createElement("p");
replaceP.textContent = "This paragraph will be replaced.";
container.appendChild(replaceP);

const newReplace = document.createElement("p");
newReplace.textContent = "Element replaced successfully!";
newReplace.style.color = "green";

setTimeout(() => {
  container.replaceChild(newReplace, replaceP);
}, 4000);

/* ===== INSERT BEFORE ===== */
const beforeText = document.createElement("p");
beforeText.textContent = "Inserted before title";
beforeText.style.color = "brown";

container.insertBefore(beforeText, title);
  `,
  chapter9:`

// BASIC PAGE SETUP
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.padding = "20px";


// DOMContentLoaded EVENT
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded");
});


// BUTTON (CLICK, DBLCLICK)
const btn = document.createElement("button");
btn.textContent = "Click Me";
btn.style.padding = "10px";
btn.style.margin = "10px";
document.body.appendChild(btn);

btn.addEventListener("click", () => {
  alert("Button Clicked");
});

btn.addEventListener("dblclick", () => {
  alert("Button Double Clicked");
});


// MOUSE EVENTS
const box = document.createElement("div");
box.textContent = "Hover Me";
box.style.width = "150px";
box.style.height = "100px";
box.style.background = "#4CAF50";
box.style.color = "white";
box.style.display = "flex";
box.style.alignItems = "center";
box.style.justifyContent = "center";
box.style.margin = "10px";
document.body.appendChild(box);

box.addEventListener("mouseover", () => {
  box.style.background = "red";
});

box.addEventListener("mouseout", () => {
  box.style.background = "#4CAF50";
});


// KEYBOARD EVENTS
const input = document.createElement("input");
input.placeholder = "Type here...";
input.style.display = "block";
input.style.margin = "10px";
document.body.appendChild(input);

input.addEventListener("keydown", (e) => {
  console.log("Key Down:", e.key);
});

input.addEventListener("keyup", (e) => {
  console.log("Key Up:", e.key);
});


// FOCUS & BLUR EVENTS
input.addEventListener("focus", () => {
  input.style.border = "2px solid green";
});

input.addEventListener("blur", () => {
  input.style.border = "2px solid red";
});


// FORM EVENTS (SUBMIT, CHANGE, INPUT)
const form = document.createElement("form");

const nameInput = document.createElement("input");
nameInput.placeholder = "Enter name";
nameInput.style.margin = "5px";

const submitBtn = document.createElement("button");
submitBtn.textContent = "Submit";
submitBtn.type = "submit";

form.appendChild(nameInput);
form.appendChild(submitBtn);
document.body.appendChild(form);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Form Submitted");
});

nameInput.addEventListener("change", () => {
  console.log("Value Changed:", nameInput.value);
});

nameInput.addEventListener("input", () => {
  console.log("Typing:", nameInput.value);
});


// WINDOW EVENTS (RESIZE, SCROLL)
window.addEventListener("resize", () => {
  console.log("Window Resized");
});

window.addEventListener("scroll", () => {
  console.log("Scrolling...");
});


// MEDIA EVENTS (PLAY, PAUSE)
const audio = document.createElement("audio");
audio.controls = true;
audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
document.body.appendChild(audio);

audio.addEventListener("play", () => {
  console.log("Audio Playing");
});

audio.addEventListener("pause", () => {
  console.log("Audio Paused");
});


// CLIPBOARD EVENTS
document.addEventListener("copy", () => {
  console.log("Copied");
});

document.addEventListener("paste", () => {
  console.log("Pasted");
});


// EVENT DELEGATION
const list = document.createElement("ul");

for (let i = 1; i <= 3; i++) {
  const li = document.createElement("li");
  li.textContent = "Item " + i;
  li.style.cursor = "pointer";
  list.appendChild(li);
}

document.body.appendChild(list);

list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    alert("Clicked: " + e.target.textContent);
  }
});

  `, 

};

// ===== WAIT FOR DOM TO BE READY =====
function init() {
// ===== BODY STYLE =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial";
document.body.style.background = "#f2f2f2ff";

// ===== HEADER =====
const header = document.createElement("header");
header.textContent = "Welcome To My JavaScript Website";
header.style.cssText =
  "background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);color:white;padding:15px;font-size:22px;text-align:center;box-shadow:0 2px 4px rgba(0,0,0,0.1);";
document.body.appendChild(header);

// ===== NAVIGATION BAR =====
const navBar = document.createElement("nav");
navBar.style.cssText =
  "background:black;display:flex;justify-content:center;gap:0;";
document.body.appendChild(navBar);

// ===== CONTAINER =====
const container = document.createElement("div");
container.style.cssText = "display:flex;min-height:85vh;";
document.body.appendChild(container);

// ===== SIDEBAR MENU (HIDDEN BY DEFAULT) =====
const nav = document.createElement("nav");
nav.style.cssText =
  "width:220px;background:black;color:white;padding:20px;display:none;";
container.appendChild(nav);

const menuTitle = document.createElement("h2");
menuTitle.textContent = "MENU";
menuTitle.style.textAlign = "center";
menuTitle.style.color = "white";
nav.appendChild(menuTitle);

// ===== MAIN CONTENT =====
const main = document.createElement("main");
main.style.cssText = "flex:1;padding:40px 0;background:#ffffff;display:flex;flex-direction:column;align-items:center;";
container.appendChild(main);

const h2 = document.createElement("h2");
const p = document.createElement("p");
p.style.fontSize = "18px";
h2.style.textAlign = "center";
p.style.textAlign = "center";
main.append(h2, p);

// ===== PAGE FUNCTION =====
function loadPage(page) {
  h2.textContent = pages[page].title;

  // Clear existing content (keep h2 and p, remove everything else)
  p.textContent = "";
  const children = Array.from(main.children);
  children.forEach(child => {
    if (child !== h2 && child !== p) {
      main.removeChild(child);
    }
  });

  // Handle special pages
  if (page === "sources") {
    loadSourcesPage();
  } else if (page === "contact") {
    loadContactPage();
  } else {
    p.textContent = pages[page].content;
  }
}

// ===== LOAD SOURCES PAGE =====
function loadSourcesPage() {
  p.textContent = "";
  
  const sourcesCard = document.createElement("div");
  sourcesCard.style.cssText = "background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);border-radius:12px;box-shadow:0 4px 6px rgba(0,0,0,0.1);padding:30px;max-width:900px;width:100%;margin-top:20px;";
  
  const sourcesTitle = document.createElement("h3");
  sourcesTitle.textContent = "Click on a chapter to view the code:";
  sourcesTitle.style.cssText = "color:white;font-size:20px;margin-bottom:25px;text-align:center;font-weight:bold;";
  sourcesCard.appendChild(sourcesTitle);
  
  const sourcesContainer = document.createElement("div");
  sourcesContainer.style.cssText = "display:flex;gap:20px;flex-wrap:wrap;justify-content:center;width:100%;";
  
  const codeDisplay = document.createElement("pre");
  codeDisplay.id = "codeDisplay";
  codeDisplay.style.cssText = "background:linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);color:#f8f8f2;padding:20px;border-radius:12px;width:100%;max-width:850px;margin-top:25px;overflow-x:auto;display:none;font-family:'Courier New',monospace;font-size:14px;box-shadow:0 4px 6px rgba(0,0,0,0.2);";
  
  const chapterGradients = [
    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
  ];
  
  const chapterHoverGradients = [
    "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
    "linear-gradient(135deg, #f5576c 0%, #f093fb 100%)",
    "linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)"
  ];
  
  ["chapter7", "chapter8", "chapter9"].forEach((chapter, index) => {
    const chapterBox = document.createElement("div");
    chapterBox.textContent = `Chapter ${7 + index}`;
    chapterBox.style.cssText = `background:${chapterGradients[index]};color:white;padding:30px 50px;border-radius:12px;cursor:pointer;font-size:18px;font-weight:bold;text-align:center;min-width:180px;transition:all 0.3s;box-shadow:0 4px 6px rgba(0,0,0,0.15);`;
    
    chapterBox.onmouseover = () => {
      chapterBox.style.background = chapterHoverGradients[index];
      chapterBox.style.transform = "scale(1.05)";
      chapterBox.style.boxShadow = "0 6px 12px rgba(0,0,0,0.25)";
    };
    chapterBox.onmouseout = () => {
      chapterBox.style.background = chapterGradients[index];
      chapterBox.style.transform = "scale(1)";
      chapterBox.style.boxShadow = "0 4px 6px rgba(0,0,0,0.15)";
    };
    
    chapterBox.onclick = () => {
      codeDisplay.textContent = chapterCodes[chapter];
      codeDisplay.style.display = codeDisplay.style.display === "block" ? "none" : "block";
    };
    
    sourcesContainer.appendChild(chapterBox);
  });
  
  sourcesCard.appendChild(sourcesContainer);
  sourcesCard.appendChild(codeDisplay);
  main.appendChild(sourcesCard);
}

// ===== LOAD CONTACT PAGE =====
function loadContactPage() {
  p.textContent = "";
  
  const contactCard = document.createElement("div");
  contactCard.style.cssText = "background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);border-radius:12px;box-shadow:0 4px 6px rgba(0,0,0,0.1);padding:30px;max-width:500px;width:100%;margin-top:20px;";
  
  // Profile Image
  const profileImg = document.createElement("img");
  profileImg.src = "h.jpeg";
  profileImg.alt = "Profile Picture";
  profileImg.style.cssText = "width:200px;height:200px;border-radius:50%;display:block;margin:0 auto 20px;border:4px solid rgba(255,255,255,0.8);object-fit:cover;box-shadow:0 4px 8px rgba(0,0,0,0.2);";
  contactCard.appendChild(profileImg);
  
  // Contact Info Container
  const infoContainer = document.createElement("div");
  infoContainer.style.cssText = "display:flex;flex-direction:column;gap:15px;background:rgba(255,255,255,0.95);padding:20px;border-radius:8px;";
  
  const contactInfo = [
    { label: "Name", value: "Suweys Shariif Nuur" },
    { label: "Phone Number", value: "+252611307042" },
    { label: "Email", value: "suweyssharafnor@gmail.com" },
    { label: "University", value: "Jamhuriya University" },
    { label: "Class", value: "CNS242" },
    { label: "ID", value: "C6240173" },
    { label: "Skill", value: "MakeUp Artest" },
    { label: "Website", value: "https://www.facebook.com/EliteHotelSomalia/" },
    { label: "Another Website", value: "https://www.facebook.com/beertabanadir/" }
  ];
  
  contactInfo.forEach(info => {
    const infoRow = document.createElement("div");
    infoRow.style.cssText = "display:flex;flex-direction:column;gap:5px;";
    
    const label = document.createElement("strong");
    label.textContent = info.label + ":";
    label.style.cssText = "color:#667eea;font-size:14px;";
    
    const value = document.createElement("span");
    if (info.label === "Email") {
      value.innerHTML = `<a href="mailto:${info.value}" style="color:#333;text-decoration:none;">${info.value}</a>`;
    } else if (info.label === "Website") {
      value.innerHTML = `<a href="${info.value}" target="_blank" style="color:#667eea;text-decoration:none;">${info.value}</a>`;
    }else if (info.label === "Another Website") {
      value.innerHTML = `<a href="${info.value}" target="_blank" style="color:#667eea;text-decoration:none;">${info.value}</a>`;
    }else if (info.label === "Phone Number") {
      value.innerHTML = `<a href="tel:${info.value}" style="color:#333;text-decoration:none;">${info.value}</a>`;
    } else {
      value.textContent = info.value;
      value.style.cssText = "color:#333;font-size:16px;";
    }
    
    infoRow.appendChild(label);
    infoRow.appendChild(value);
    infoContainer.appendChild(infoRow);
  });
  
  contactCard.appendChild(infoContainer);
  main.appendChild(contactCard);
}

// ===== CREATE NAVIGATION LINKS =====
Object.keys(pages).forEach(page => {
  const navLink = document.createElement("a");
  navLink.textContent = page.toUpperCase();
  navLink.href = "#";
  navLink.style.cssText =
    "color:white;padding:15px 25px;text-decoration:none;display:inline-block;";

  navLink.onmouseover = () => navLink.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  navLink.onmouseout = () => navLink.style.background = "transparent";

  navLink.onclick = (e) => {
    e.preventDefault();
    loadPage(page);
    // Update active link
    navBar.querySelectorAll("a").forEach(link => {
      link.style.background = "transparent";
    });
    navLink.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  };

  navBar.appendChild(navLink);
});


// ===== CREATE SIDEBAR MENU ITEMS (HIDDEN) =====
Object.keys(pages).forEach(page => {
  const item = document.createElement("div");
  item.textContent = page.toUpperCase();
  item.style.cssText =
    "padding:12px;margin:8px 0;cursor:pointer;background:#5d4037;text-align:center;color:white;";

  item.onmouseover = () => item.style.background = "#7d5d4f";
  item.onmouseout = () => item.style.background = "#5d4037";

  item.onclick = () => {
    loadPage(page);
    nav.style.display = "none";
  };

  nav.appendChild(item);
});

// ===== TOGGLE SIDEBAR MENU BUTTON =====
const menuToggleBtn = document.createElement("button");
menuToggleBtn.textContent = "☰ MENU";
menuToggleBtn.style.cssText = "position:fixed;top:70px;left:10px;background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);color:white;border:none;padding:10px 15px;cursor:pointer;z-index:1000;box-shadow:0 2px 4px rgba(0,0,0,0.2);";
menuToggleBtn.onclick = () => {
  if (nav.style.display === "none" || nav.style.display === "") {
    nav.style.display = "block";
  } else {
    nav.style.display = "none";
  }
};
document.body.appendChild(menuToggleBtn);

// ===== DEFAULT PAGE =====
loadPage("home");
// Set active navigation link
navBar.querySelectorAll("a")[0].style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

// ===== FOOTER =====
const footer = document.createElement("footer");
footer.textContent = "© SUWEYS SHARIIF NUUR ";
footer.style.cssText =
  "background:#000000;color:white;text-align:center;padding:10px;";
document.body.appendChild(footer);

} // End of init function

// Run init when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM is already ready
  init();
}