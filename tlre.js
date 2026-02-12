console.log("TLRE JS Loaded");

const resourcesDB = {
    "Maths": {
        "Algebra": ["Algebra Basics PDF", "Quadratic Equations Video", "Practice Problems Link"],
        "Geometry": ["Geometry Notes PDF", "Triangles Video Tutorial", "Practice Link"]
    },
    "Physics": {
        "Mechanics": ["Newton's Laws PDF", "Projectile Motion Video", "Lab Exercises Link"],
        "Optics": ["Light & Lens Notes", "Refraction Video", "Practice Problems Link"]
    },
    "Chemistry": {
        "Organic": ["Alkanes PDF", "Reactions Video", "Practice Exercises Link"],
        "Inorganic": ["Periodic Table Notes", "Lab Demonstration Video", "Problems Link"]
    },
    "Computer Science": {
        "Programming": ["Python Basics PDF", "Loops Video", "Coding Challenges Link"],
        "Data Structures": ["DS Notes PDF", "Trees Video", "Practice Exercises Link"]
    },
    "Biology": {
        "Genetics": ["DNA Notes PDF", "Gene Editing Video", "Problems Link"],
        "Anatomy": ["Human Body Notes PDF", "Organ Systems Video", "Lab Exercises Link"]
    },
    "Language": {
        "Grammar": ["Grammar Rules PDF", "Examples Video", "Exercises Link"],
        "Vocabulary": ["Word List PDF", "Learning Video", "Practice Link"]
    }
};

function getResources() {
    const topic = document.getElementById("topic-input").value.trim();
    const subject = document.getElementById("subject-select").value;
    const outputDiv = document.getElementById("resource-output");

    if(!subject || !topic) {
        outputDiv.innerHTML = "<em>Please enter a topic and select a subject.</em>";
        return;
    }

    const subjectResources = resourcesDB[subject];
    let matchedResources = [];

    if(subjectResources) {
        for(const key in subjectResources) {
            if(key.toLowerCase().includes(topic.toLowerCase())) {
                matchedResources = subjectResources[key];
                break;
            }
        }
    }

    if(matchedResources.length > 0) {
        let html = `<strong>Resources for ${topic} (${subject}):</strong><ul>`;
        matchedResources.forEach(res => {
            html += `<li>${res}</li>`;
        });
        html += "</ul>";
        outputDiv.innerHTML = html;
    } else {
        outputDiv.innerHTML = `<em>No resources found for "${topic}" in ${subject}.</em>`;
    }
}