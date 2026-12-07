# Purrfect Picks

CCT360 Project 2  
Yushu (Lucia) Li

## Theme

Option C: Catalogue.

Purrfect Picks is a cat breed catalogue featuring eight breeds.
Visitors can browse the collection, save favourites, view breed
details and use a demonstration inquiry form.

The design uses a beige and brown colour palette, with Lora for
headings and DM Sans for body text.

## Pages

- index.html: Homepage with eight cat cards generated from JavaScript data.
- detail.html: Selected breed information, a profile sidebar and FAQ.
- contact.html: Inquiry form with required fields and a character counter.

## Features

- Light and dark mode toggle.
- Save and unsave buttons with a saved items counter.
- Read more / Show less toggle on the detail page.
- Live character counter on the contact form.
- Responsive navigation with a mobile drawer.
- Expandable FAQ using an accordion.
- Form validation and demonstration submission feedback.

Saved selections and the theme reset when the page reloads.
The contact form does not send or store messages.

## Structure and Styling

- Bootstrap 6 for the responsive grid and components.
- Custom CSS variables for colours, spacing and rounded corners.
- Custom CSS Grid for the detail page facts.
- Custom Flexbox for the footer.
- Eight cat objects stored in js/data.js.
- Cards generated in js/main.js.
- Figma PNG exports stored in design/.

## Image and Font Credits

The eight cat images, images/cat1.png through images/cat8.png,
were generated with ChatGPT's image generation tool for this project.
They are illustrations of breeds, not photographs of actual cats.

Lora and DM Sans are loaded through Google Fonts.

## AI Tools Statement

I used ChatGPT to generate images of the cat breeds I selected and
draft the breed descriptions displayed on the detail page. 
I also used it for explanations and step-by-step guidance.

## Figma

https://www.figma.com/design/0z8Cgyyt65q6C7hVHRWFJj

## Run Locally

Open the project folder in VS Code and open index.html with Live Server.