export async function landingPage(pageSection){
    if(pageSection === 'hero'){
        return {
            headline: "Build better UI copy, instantly",
            subtext: "Generate clear UX text in seconds",
            cta: "Get started",
        };
    }

    if(pageSection === "features"){
        return{
            title: "Why use this?",
            points: [
                "Consistent UX copy",
                "Fast and easy to use",
                "Build for developers"
            ]
        }
    }

    if(pageSection === "footer"){
        return{
            text: "Build for developers who care about UX",
        }
    }

    return{
        text: "Unknown Section",
    }
}