import React, { useState } from "react";

const ChemistryLab = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  // Reactions map: reactant -> product
  const reactions = {
    "h2 + o2": "2H2 + O2 → 2H2O",
    "na + cl2": "2Na + Cl2 → 2NaCl",
    "c + o2": "C + O2 → CO2",
    "fe + o2": "4Fe + 3O2 → 2Fe2O3",
    "hcl + naoh": "HCl + NaOH → NaCl + H2O",
    "ch4 + o2": "CH4 + 2O2 → CO2 + 2H2O"
  };

  // Generate reverse map: product -> reactant
  const reverseReactions = {};
  Object.keys(reactions).forEach((r) => {
    reverseReactions[reactions[r].toLowerCase()] = r;
  });

  const runReaction = () => {
    const value = input.toLowerCase().replace(/\s+/g, "");
    let found = false;

    // Check reactant -> product
    for (let r in reactions) {
      if (value === r.replace(/\s+/g, "")) {
        setOutput(`✅ Product: ${reactions[r]}`);
        found = true;
        break;
      }
    }

    // Check product -> reactant
    if (!found) {
      for (let p in reverseReactions) {
        if (value === p.replace(/\s+/g, "")) {
          setOutput(`🔄 Reactant: ${reverseReactions[p]}`);
          found = true;
          break;
        }
      }
    }

    if (!found) {
      setOutput(`⚡ No known reaction for: ${input}`);
    }
  };

  return (
    <div style={{
      maxWidth: "800px",
      margin: "20px auto",
      padding: "20px",
      background: "#111",
      borderRadius: "15px",
      color: "white",
      fontFamily: "Arial"
    }}>
      <h1 style={{ textAlign: "center", color: "#00fff7" }}>🧪 Chemistry Lab</h1>
      <p style={{ textAlign: "center", color: "#0f0" }}>
        Type reactants or product to see the reaction result
      </p>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter reactant or product (e.g., H2 + O2 or 2H2 + O2 → 2H2O)"
        style={{
          width: "100%",
          height: "100px",
          borderRadius: "10px",
          padding: "10px",
          fontSize: "16px",
          fontFamily: "monospace",
          background: "#0a0a0a",
          color: "#0f0",
          border: "1px solid #00fff7",
          marginBottom: "10px"
        }}
      />

      <button
        onClick={runReaction}
        style={{
          display: "block",
          margin: "10px auto",
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "15px",
          background: "#00fff7",
          border: "none",
          fontWeight: "bold",
          cursor: "pointer",
          color: "black"
        }}
      >
        Run Reaction
      </button>

      <div style={{
        marginTop: "20px",
        padding: "15px",
        minHeight: "50px",
        borderRadius: "10px",
        border: "1px solid #00fff7",
        background: "#000",
        whiteSpace: "pre-wrap",
        color: output.includes("✅") ? "yellow" : output.includes("🔄") ? "cyan" : "lightgreen",
        fontFamily: "monospace",
        fontSize: "16px"
      }}>
        {output || "Output will appear here..."}
      </div>
    </div>
  );
};

export default ChemistryLab;