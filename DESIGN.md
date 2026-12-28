---
name: GymBaazi
description: The website for the GymBaazi iPhone app, drawn in the app's "Plates" look
colors:
  red: "#DB2C27"
  blue: "#1C62D6"
  green: "#118549"
  purple: "#7A3FC4"
  orange: "#C44F0A"
  teal: "#0B7A85"
  yellow: "#FFC61A"
  yellow-hover: "#FFD75A"
  floor: "#1C1D21"
  floor-light: "#DADDE2"
  ink: "#141518"
  card: "#2B2D34"
  raised: "#41444E"
  steel: "#C6CAD1"
  steel-dark: "#8A909B"
  chalk: "#F4F3EE"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(3.5rem, 8.7vw, 8.75rem)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 6rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: "2rem"
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  button:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 900
    lineHeight: "1.75rem"
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  lead:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: "1.75rem"
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: "1.75rem"
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: "1.75rem"
rounded:
  inner: "20px"
  button: "26px"
  card: "28px"
  full: "9999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  section-y: "5rem"
  section-gap: "2.5rem"
  heading-to-text: "1.25rem"
components:
  button-now:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 28px"
    height: "56px"
  button-now-hover:
    backgroundColor: "{colors.yellow-hover}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 28px"
    height: "56px"
  button-dark-hover:
    backgroundColor: "{colors.raised}"
  weight-chip:
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  card-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "16px 24px 16px 16px"
  card-text:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "48px"
  segmented:
    backgroundColor: "{colors.raised}"
    rounded: "{rounded.button}"
    padding: "6px"
  segmented-selected:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.inner}"
    height: "44px"
---

# Design System: GymBaazi

## Overview

**Creative North Star: "One Bumper Plate"**

The look comes from the iOS app, where it is called "Plates" (`Plates.swift` in the app repository). The site follows the app, not the other way round. A workout is a colored gym plate, a finished day is a plate in a calendar, and a weight is the plates on a bar.

Plate colors fill whole sections, with speckled gym floor between them. Each section has one big object and a few words. Sections show working parts of the app: pick a color, change a weight, watch the rest timer.

The owner rejected neutral gray with one accent color, and any bear.

**Key Characteristics:**
- Whole sections in one solid plate color, or on speckled floor.
- One bumper plate that rolls down the home page.
- Very wide, very heavy headings and numbers.
- Yellow for the next tap.
- Big rounded cards and buttons.

## Colors

Strong, solid plate colors on dark or light rubber floor.

### Primary
- **Tap Yellow** (`yellow`): the button for the next step. It gets lighter on hover (`yellow-hover`).

### Secondary
- **Plate Red, Blue, Green and Purple** (`red`, `blue`, `green`, `purple`): section fills, page bands and workout plates. Red and green also mean wrong and right form.

### Tertiary
- **Plate Orange and Teal** (`orange`, `teal`): two more colors a workout can have. They are in the color picker only and fill no section.

### Neutral
- **Dark Floor** (`floor`): speckled floor behind the Plan and Form sections and the footer.
- **Light Floor** (`floor-light`): speckled floor behind the calendar and the text of the Help, Privacy and Terms pages. A 45% layer of the same color makes the specks paler.
- **Ink** (`ink`): text on yellow, white and light floor. Also the page background, dark buttons and dark cards.
- **Card** and **Raised** (`card`, `raised`): trays, the video frame, and controls on dark floor. Raised is also the hover color of dark buttons.
- **Steel** (`steel`): plate hubs, the bar, the 1.25 kg plate, and quiet text on dark floor.
- **Dark Steel** (`steel-dark`): the sleeve and collar of the bar, rest-day dots, the scrollbar thumb.
- **Chalk** (`chalk`): the selected option in a picker, and the 5 kg plate.
- **White** (`white`): text on plate colors and dark floor, and the card for long text.

### Named Rules
**The Next Tap Rule.** A yellow button is the next thing to tap. Other yellow is limited to: the 15 kg plate, the ring around today or the selected day, the rest ring, focus outlines on dark floor, selected text, floor specks, and the last section, which is all yellow with an ink button.

**The Same Color Rule.** A workout keeps its color everywhere. Change Monday's color in the Plan section and the calendar changes too.

**The White on Color Rule.** Text on red, blue, green and purple is white. Text on yellow, chalk, steel and light floor is ink. Steel text is for dark floor only; on plate colors its contrast is too low (2.9:1 on red and green).

## Typography

**Display Font:** Archivo (with sans-serif)
**Body Font:** Archivo (with sans-serif)

**Character:** One typeface in two widths. The file is self-hosted (`/assets/archivo.woff2`), with weights 500 to 900 and widths 100% to 125%.

### Hierarchy
- **Display** (900, 125% wide, 3.5rem to 8.75rem, 0.98): the home page heading only, in four lines.
- **Headline** (900, 125% wide, 2.75rem to 6rem, 1): section headings. The heading of a text page uses 7vw in place of 6vw, with the same limits.
- **Title** (900, 125% wide, 1.5rem, 1.875rem on wide screens): headings in long text. The wordmark is also 1.5rem.
- **Button** (900, 125% wide, 1.25rem): button labels.
- **Lead** (500, 1.25rem, 1.5rem on wide screens): the short text under a heading, 34 to 36 characters wide at most.
- **Body** (500, 1.125rem): all other text. In long text the line height is 1.625 and the card is 80ch wide at most.
- **Label** (600 to 700, 1.125rem): navigation, day names, weight chips, picker options.

Large numbers use the heading style. The weight goes from 4rem to 7.5rem. Weights and clocks use tabular figures, so they do not jump.

### Named Rules
**The Two Voices Rule.** Weight 900 at 125% width is for headings, numbers, button labels and words on a plate. Weight 500 to 700 at 100% width is for text.

**The Plate Capitals Rule.** Only words printed on a plate are in capitals. Headings and buttons use sentence case.

## Layout

Home page sections are at least one screen high and as wide as the window. The side gutter grows from 1.25rem to 4rem. Most sections have 5rem above and below.

- **Split:** words on one side, one big object on the other. The object changes sides between sections. The column gap is 5vw and the row gap is 2.5rem. Below 1024px it is one column: heading and text, object, controls. In the last section the button comes before the object.
- **Wide:** the bar and the calendar use the full width. The heading and its text sit above them in a 3 to 2 grid.
- **Text page:** a band of plate color with the heading and a plate cut off at the right edge, then light floor. Help sits on the floor. Privacy and Terms sit in a white card.

Large plates may be cut off by the edge of the screen. The main breakpoint is 1024px. The section links in the header appear at 768px, and small spacing changes happen at 640px.

## Elevation & Depth

Sections and cards are flat. Only objects have a shadow: big plates, the phone and the video frame. The shadow falls down and is soft. Depth inside a plate comes from thin light and dark rings, not from gradients.

### Shadow Vocabulary
- **Plate** (`box-shadow: 0 1.1rem 1.8rem rgb(0 0 0 / 0.42)`): the rolling plate and the large plates used as decoration. Calendar plates have none.
- **Device** (`box-shadow: 0 1.6rem 3rem rgb(0 0 0 / 0.45)`): the phone and the video frame.

### Named Rules
**The Objects Only Rule.** Give a shadow to a thing, such as a plate or a phone. Do not give one to a card, a button or a section.

## Shapes

Circles and big round corners. Cards and trays have a 28px radius, buttons 26px, and options inside a tray 20px. Weight chips and the video's Pause button are full pills. The plates on the bar are upright bars with round corners and a dark edge (30% black).

The floor specks are small, uneven chips in the plate colors and gray, in a 720px tile at half strength.

## Components

### Buttons
Big and easy to hit.
- **Shape:** round corners (26px), at least 56px high, 28px of space left and right. The button in the last section is 72px high.
- **Next tap:** yellow with ink text. Lighter yellow on hover.
- **Dark:** ink with white text. Raised gray on hover.
- **Press and focus:** the color changes in 150ms and the button moves down 1px. Focus is a 3px outline, 4px away: white on plate colors, yellow on dark floor, ink on light floor and on yellow.
- **Disabled:** the weight buttons go to 50% opacity at their limits.

### Chips
- **Weight chip:** a pill in the plate's own color with a 2px dark edge. It names one plate on the bar, with a count if there are more. It is not a button.

### Cards / Containers
- **Ink card:** 28px corners, no shadow, on a plate color. Holds a live value, such as the rest timer or the sets for a muscle.
- **Text card:** white, 28px corners, no shadow, on light floor. Space inside is 24px at the sides and 32px above and below, and 48px all round on wide screens. For long text.

### Pickers
- **Day picker:** a ring in the workout's color for each training day and a small gray dot for each rest day. The selected day is filled and has a 4px yellow ring.
- **Color picker:** six small plates in a dark tray. The selected one sits on chalk.
- **Two-way switch:** a raised gray tray with 6px of space inside. The selected half is chalk with ink text.

### Navigation
The header lies over the first section and scrolls away with it. The wordmark is on the left and the links are on the right in white, weight 600. An underline appears on hover. Below 768px only Help stays; there is no menu button. Footer links are always underlined, and the underline gets thicker on hover. The footer ends with the name across the full width.

### The Plate
The app's bumper plate, drawn on a 400-point square with the app's own measurements. It has a light line near the rim, a darker inner disc, three slots and a steel hub. Its options:
- Words along the top and bottom of the rim, in white capitals. Long words get smaller.
- A number or clock on a wider hub, which covers the slots.
- A picture or a QR code in place of the hub. The QR code shows only from 1024px, because a phone cannot scan its own screen.
- A 16-point yellow ring at the rim that shows time left, or marks today.

The drawing is hidden from screen readers, so the page must say the same thing in text.

### The Rolling Plate
On the home page one plate rolls from section to section with the scroll. It rests for the first and last fifth of the way. It makes whole turns only, so its words end the right way up. While it moves it is bare: hub and words fade out, so text it passes behind stays readable. At rest it is dressed. At the bar it turns edge-on and becomes the first plate. In the calendar it leaves a plate behind on today.

Supporting motion is small: the other plates slide onto the bar (0.55s, 90ms apart), and the rest ring runs down with the clock.

With reduced motion nothing rolls or slides. Each section has its own still plate, except the bar, where the first plate is drawn from the side. The plates are already on the bar, and the video waits for Play.

### The Bar
A bar seen from the side, loaded with the real kilogram plates for the weight shown. Plate heights come from the app's drawing, which is 128 points high.

## Do's and Don'ts

### Do:
- **Do** check the app first. When the app's Plates look changes, change the site to match.
- **Do** fill a whole section with one plate color, or use the floor.
- **Do** put long text in a white card on light floor.
- **Do** draw every plate with the shared plate component.
- **Do** give each section its own still plate for reduced motion.

### Don't:
- **Don't** use neutral gray with one accent color. The owner rejected it.
- **Don't** use a bear anywhere.
- **Don't** make a button yellow unless it is the next tap.
- **Don't** add a second typeface.
- **Don't** add another large scroll effect beside the rolling plate.
