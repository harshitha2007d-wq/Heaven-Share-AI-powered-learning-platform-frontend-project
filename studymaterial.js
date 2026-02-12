console.log("Study Material Page Loaded");

function openMaterial(subject) {

    if (subject === "maths") {
        window.location.href = "subjects/PUC/maths.html";
    }

    else if (subject === "physics") {
        window.location.href = "subjects/PUC/physics.html";
    }

    else if (subject === "chemistry") {
        window.location.href = "subjects/PUC/chemistry.html";
    }

    else if (subject === "biology") {
        window.location.href = "subjects/PUC/biology.html";
    }

    else if (subject === "cs") {
        window.location.href = "subjects/PUC/computer science.html";
    }

    else {
        alert("Study material not available");
    }
}