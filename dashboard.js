const courses = [
  {
    code: "NSG 101",
    title: "Nursing Practice I",
    simulations: [
      {
        title: "Focused assessment during a transfer",
        description: "Practice observing and documenting a change during a simulated bed-to-chair transfer.",
        guidanceUrl: "simulation-transfer.html",
        formUrl: "https://forms.cloud.microsoft/r/zhPB3f0FaY",
        printUrl: "print-transfer.html",
        pilot: true,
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

function formLink(label, href, className) {
  const anchor = link(`${label} (new tab)`, href, className);
  anchor.target = "_blank";
  anchor.rel = "noopener";
  return anchor;
}

function renderCourse(course) {
  document.title = `${course.code} · Nursing Simulation Hub`;
  const main = document.querySelector("main");
  const hero = element("div", "", "hero open-heading");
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
    const card = element("article", "", "simulation simulation-card");
    const title = element("h3", "", "simulation-title");
    const icon = element("span", "", "simulation-icon");
    icon.setAttribute("aria-hidden", "true");
    title.append(icon, element("span", simulation.title));
    card.append(title);
    if (simulation.description) card.append(element("p", simulation.description));
    if (simulation.guidanceUrl) {
      card.append(link("View simulation guidance →", simulation.guidanceUrl, "button"));
      main.append(card);
      continue;
    }
    if (simulation.instructionsUrl) {
      card.append(link("View lab instructions", simulation.instructionsUrl, "instructions"));
    }
    const formLabel = simulation.pilot ? "Open test form" : "Record lab experience";
    card.append(
      element("p", `${course.code} · Microsoft Forms`, "form-context"),
      formLink(formLabel, simulation.formUrl, "button"),
      element("p", "For assigned submissions, save your PDF and upload it to Blackboard from your own device.", "handoff"),
    );
    if (simulation.blackboardUrl) {
      card.append(link("Open Blackboard assignment", simulation.blackboardUrl));
    }
    main.append(card);
  }
}

function renderInstructorIndex(index) {
  for (const course of courses) {
    const section = element("section", "", "simulation");
    section.append(element("h2", `${course.code} · ${course.title}`));
    if (course.simulations.length === 0) {
      section.append(element("p", "No simulation resources listed yet."));
    }
    for (const simulation of course.simulations) {
      section.append(element("h3", simulation.title));
      if (simulation.pilot) section.append(element("p", "Practice example"));
      const links = element("ul", "");
      for (const [label, url, makeLink] of [
        ["Student guidance", simulation.guidanceUrl || simulation.instructionsUrl, link],
        [simulation.pilot ? "Microsoft Forms tester" : "Microsoft Forms", simulation.formUrl, formLink],
        ["Printable backup", simulation.printUrl, link],
      ]) {
        if (!url) continue;
        const item = element("li", "");
        item.append(makeLink(label, url));
        links.append(item);
      }
      section.append(links);
    }
    index.append(section);
  }
}

const requestedCourse = new URLSearchParams(window.location.search).get("course");
const course = courses.find(({ code }) => code === requestedCourse);
const instructorIndex = document.querySelector("#instructor-courses");

if (instructorIndex) {
  renderInstructorIndex(instructorIndex);
} else if (course) {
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
