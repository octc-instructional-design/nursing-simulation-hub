# Nursing Simulation Hub

[Open the Nursing Simulation Hub](https://octc-instructional-design.github.io/nursing-simulation-hub/)

A student-facing directory for finding nursing simulation materials and opening Microsoft Forms. Students use their saved PDF to turn in the assignment in Blackboard.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. The site uses plain HTML, CSS, and JavaScript and has no build step.

## Add a simulation

Edit the course list in `dashboard.js`. Each simulation needs a student-facing `title`. Use `formUrl` to link straight to Microsoft Forms or `guidanceUrl` to open a dedicated simulation page with its own form button. Add a `description` for a short instruction, an `instructionsUrl` for a handout or guidance page, and a `blackboardUrl` for the assignment when those links are available.

NSG 101 contains a fictional practice scenario about observing and documenting a change during a transfer. The guidance page opens the tester form. Replace this example with an instructor-confirmed simulation and response link before assigning the hub to students.

## Lab tablet and Blackboard links

Open the course from the home screen and copy its full URL. For example, the NSG 101 route ends in `?course=NSG%20101`. Bookmark that URL on a lab tablet or add it to the corresponding Blackboard course. The hub has no sign-in. The linked form controls who can submit, and students can use their own device for the Blackboard upload.

## GitHub Pages

The files can be published from the repository root through GitHub Pages. Verify the instructor-provided links and student access before publishing.
