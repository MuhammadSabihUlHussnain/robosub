# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML and CSS with small vanilla JavaScript modules, no build step, deployed by GitHub Pages from `main` as today. Sabih left the choice open ("whatever makes the best interactive pages", 2026-12-07). Chosen because the site is five pages that students maintain: no tooling keeps it editable by anyone and keeps deployment unchanged. A library is vendored into the repo only when a page's interaction needs it.

## Users

- **Competition judges** reviewing the team's documentation. They need to understand the vehicle's design, the reasons behind it, and how the team tested it.
- **Sponsors and prospective sponsors** deciding whether to fund the team. They need proof of real progress and a direct way to reach the team.
- **University and public**: faculty, families and visitors who follow the project.

Prospective members were offered as an audience and not selected (2026-12-07).

## Product Purpose

The website of Southern Miss Robotics' RoboSub team ("Southern Miss Robotics - AUV") and the autonomous underwater vehicle it builds for the RoboSub competition. It shows the vehicle, how the team built it, who built it, who supports it, and how to reach the team. Success: judges understand the design and its testing, sponsors see progress and make contact, and the public can follow the build.

## Positioning

A student-built AUV at the University of Southern Mississippi, developed from scratch in documented phases: a first water-test platform, a PVC prototype with a camera, bench electronics bring-up, a fabricated frame, CAD refinement, and pool testing of the current vehicle. Every photo, render and test clip on the site is the team's own.

## Operating Context

- Visitors arrive from competition documentation, sponsor outreach, university channels and Instagram (@usm.raim), on desktops and phones.
- Hosted on GitHub Pages at https://muhammadsabihulhussnain.github.io/robosub/ from the public repo MuhammadSabihUlHussnain/robosub.
- Contact is by email (Jose.Martinez@usm.edu). There is no form or backend. Outbound links: the Robotics and Intelligent Machines Club page on USM CampusGroups, and Instagram.

## Capabilities and Constraints

- Pages: Home, Team Members, RoboSub (the build story), Sponsors, Contact.
- Videos: `assets/videos/wet-test.mov` (7 MB, H.264) and `assets/videos/team-video.mov` (75 MB, H.264).
- No 3D model file exists yet. The team may supply one later (GLB, STL, OBJ or STEP) for a 3D viewer on the RoboSub page; leave room for it.
- Facts from the software progress log may appear in site copy (approved 2026-12-07); names and chat text stay out.
- Approved public facts from team email (2026-12-07): the team competed at RoboSub 2026 in Irvine, California (no placing known); one team across Gulf Park (Ocean Engineering) and Hattiesburg (Computing Sciences and Computer Engineering) meeting weekly on Wednesdays at the Ocean Engineering Lab, Lloyd Hall 113; the OE-lab test tank on casters and its drain design challenge; the sonar mapping subteam; the Infinity Science Center showcase (2026-10-14); Underwater Intervention in New Orleans (2026-12-03) with student passes from KMS Oceanic Consultants; work in progress (torpedo launcher, dropper, robotic arm, new trays and mounts, ZED stereo camera, buoyancy control study).
- The roster stays as it is until the team confirms new members (2026-12-07).
- Dated sources for the approved facts (team email): RoboSub 2026 took place in summer 2026 ("a successful competition in Irvine this summer", 2026-08-24); weekly Wednesday meetings since September 2026 (2026-09-10), held in the OE Lab with Microsoft Teams access for remote members; the sonar mapping subteam document was shared 2026-11-02 (fall 2026); the test tank casters and drain challenge were announced 2026-11-30. Use absolute dates, never "this fall".

## Brand Commitments

- Name "Southern Miss Robotics - AUV"; student organization "Robotics and Intelligent Machines Club" (RAIM).
- Logo `assets/usm-robotics-logo.png`; favicon `assets/usm-robotics-favicon.png`.
- Keep the site's current colour palette (Sabih, 2026-12-07).
- Voice: first person plural ("we"), plain and factual.

## Evidence on Hand

- Photos and renders under `assets/images/robosub_website_sorted_assets/`: homepage shots, 13 build-journey photos, 11 CAD renders (including isometric, front and angle renders on dark backgrounds), 9 mechanical photos, 8 navionics and software images (including an object-detection screenshot and an underwater detection test), 5 lab and poolside photos, 12 pool thruster-test video frames and the source clip (2026-04-30).
- Team: 16 headshots and a group photo in `assets/team/headshots/`; names in `team.html`. Faculty: Dr. Jose Martinez and Dr. Gero Nootz.
- Sponsors: Integer Technologies, Mississippi Highway Patrol, Petal Fire Department, B&W Fabrications; logos in `assets/sponsors/`.
- Software progress log extract (February to May 2026) in `05_navionics_software_page/software_04_progress_log_extract.txt`: ROS 2 nodes, YOLO detection, ESC PWM thruster control, ArduSub with MAVROS, Gazebo simulation. Approved for site copy.
- New photos (2026-12-07): `assets/images/updates/underwater-intervention-2026-team.jpg` (team at Underwater Intervention) and `assets/images/updates/oe-lab-test-tank.jpg` (the OE-lab test tank). Web-sized copies of every photo live in `assets/images/web/`; compressed videos are `assets/videos/*.mp4`.
- Sponsors confirmed: Integer Technologies, Mississippi Highway Patrol, Petal Fire Department, B&W Fabrications. Companies contacted at Underwater Intervention are prospects only and never appear as sponsors.
- Absent, never to be invented: competition results, placings or rankings, vehicle specifications (size, mass, depth rating, speed, thruster count), budgets, sponsorship tiers or amounts, testimonials, and dates beyond those the team supplies.

## Product Principles

1. Show the vehicle and the work: real photos, renders and footage carry every claim.
2. Explain the engineering clearly enough for a judge, in words a sponsor can follow.
3. Every page leaves sponsors a short path to the team.
4. Show progress honestly: phases and tests as they happened, never invented results.
5. Stay easy to maintain: a student can update text, photos or the roster without tools.
