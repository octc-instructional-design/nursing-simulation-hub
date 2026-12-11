const courses = [
  {
    code: "NSG 101",
    title: "Nursing Practice I",
    simulations: [
      {
        title: "Focused assessment during a transfer",
        description: "Practice observing and documenting a change during a simulated bed-to-chair transfer.",
        guidanceUrl: "simulation-transfer.html",
      },
    ],
  },
  { code: "NSG 109", title: "Transition: Medic to ADN I", simulations: [] },
  { code: "NSG 219", title: "Medical Surgical Nursing I", simulations: [] },
  { code: "NSG 211", title: "Maternal Newborn Nursing", simulations: [] },
  { code: "NSG 213", title: "Pediatric Nursing", simulations: [] },
];

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(label, href, className) {
  const anchor = element("a", label, className);
  anchor.href = href;
  return anchor;
}

function renderCourse(course) {
  document.title = `${course.code} · Nursing Simulation Hub`;
  const main = document.querySelector("main");
  const hero = element("div", "", "hero");
  hero.append(
    link("← All courses", "./", "back"),
    element("p", course.code, "course-code"),
    element("h1", course.title),
  );
  main.replaceChildren(hero, element("h2", "Simulations"));

  if (course.simulations.length === 0) {
    main.append(element("p", "Simulation materials will appear here when they’re available."));
  }

  for (const simulation of course.simulations) {
    const card = element("article", "", "simulation");
    card.append(element("h3", simulation.title));
    if (simulation.description) card.append(element("p", simulation.description));
    if (simulation.guidanceUrl) {
      card.append(link("View simulation guidance →", simulation.guidanceUrl, "button"));
      main.append(card);
      continue;
    }
    if (simulation.instructionsUrl) {
      card.append(link("View lab instructions", simulation.instructionsUrl, "instructions"));
    }
    const formLabel = simulation.pilot ? "Open test form ↗" : "Record lab experience ↗";
    card.append(
      element("p", `${course.code} · Microsoft Forms`, "form-context"),
      link(formLabel, simulation.formUrl, "button"),
      element("p", "For assigned submissions, save your PDF and upload it to Blackboard from your own device.", "handoff"),
    );
    if (simulation.blackboardUrl) {
      card.append(link("Open Blackboard assignment", simulation.blackboardUrl));
    }
    main.append(card);
  }
}

const requestedCourse = new URLSearchParams(window.location.search).get("course");
const course = courses.find(({ code }) => code === requestedCourse);

if (course) {
  renderCourse(course);
} else {
  const courseList = document.querySelector("#courses");
  for (const { code, title } of courses) {
    const card = link("", `?course=${encodeURIComponent(code)}`, "course-card");
    const arrow = element("span", "→", "course-arrow");
    arrow.setAttribute("aria-hidden", "true");
    card.append(element("span", code, "course-code"), element("span", title, "course-title"), arrow);
    courseList.append(card);
  }
}
