import { landingPage } from "./landingPage.js";

const pageSection = process.argv[2];

if(!pageSection){
    console.log("Please provide a page section: hero | features | footer");
    process.exit(1);
}

async function page(){
    const copy = await landingPage(pageSection);
    console.log(`\n ${pageSection.toUpperCase()} Section Copy: \n`)

    if(pageSection === "hero"){
        console.log("Headline:",copy.headline)
        console.log("Subtext:",copy.subtext)
        console.log("CTA:",copy.cta)
    }

    if (pageSection === "features") {
    console.log(copy.title);
    copy.points.forEach((point, index) => {
      console.log(`${index + 1}. ${point}`);
    });
  }

  if (pageSection === "footer") {
    console.log(copy.text);
  }
}

page();