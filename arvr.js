// HeavenShare AR/VR Lab JavaScript
// This file is optional but confirms the AR/VR module is loaded correctly

document.addEventListener("DOMContentLoaded", () => {
    console.log("AR/VR Lab Loaded Successfully");

    // Check if A-Frame is loaded
    if (typeof AFRAME === "undefined") {
        console.error("A-Frame not loaded!");
        alert("A-Frame library failed to load.");
        return;
    }

    console.log("A-Frame detected");

    // Simple interaction example (future-ready)
    const scene = document.querySelector("a-scene");

    if (scene) {
        scene.addEventListener("loaded", () => {
            console.log("AR/VR Scene Loaded Completely");
        });
    }

    // Future extension placeholder
    // You can add physics, interaction, or controls later
});