console.log("AutoClass Loaded");

function startClass() {
    const level = document.getElementById("classLevel").value;
    const subject = document.getElementById("subject").value;
    const box = document.getElementById("lessonBox");

    if (!level || !subject) {
        box.innerHTML = "⚠️ Please select class level and subject.";
        return;
    }

    let lesson = "";

    if (subject === "Maths") {
        lesson = "📘 Maths AutoClass: We start with basic concepts, formulas, and real-life examples. Each topic builds logically step by step for strong understanding.";
    }
    else if (subject === "Physics") {
        lesson = "🔬 Physics AutoClass: Concepts are explained using laws, diagrams, and applications in daily life to build intuition.";
    }
    else if (subject === "Chemistry") {
        lesson = "⚗️ Chemistry AutoClass: Topics include reactions, equations, molecular structures, and conceptual clarity.";
    }
    else if (subject === "Computer Science") {
        lesson = "💻 CS AutoClass: Covers algorithms, logic building, programming basics, and problem-solving approach.";
    }

    box.innerHTML = `
        <strong>Level:</strong> ${level}<br>
        <strong>Subject:</strong> ${subject}<br><br>
        ${lesson}<br><br>
        🎯 AutoClass adapts pace automatically for the learner.
    `;
}