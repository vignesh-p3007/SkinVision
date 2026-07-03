import React from "react";

function ResultCard({ result }) {
  if (!result) return null;

  // Normalize prediction (to handle case mismatches)
  const prediction = result.prediction.trim().toLowerCase();

  // Define messages and colors for each prediction class
  const classDetails = {
    "melanoma": {
      color: "red",
      advice: "⚠️ Dangerous skin cancer detected. Please consult a dermatologist immediately for treatment."
    },
    "squamous cell carcinoma": {
      color: "red",
      advice: "⚠️ High-risk cancer detected (Squamous Cell Carcinoma). Seek medical attention as soon as possible."
    },
    "basal cell carcinoma": {
      color: "red",
      advice: "⚠️ Possible Basal Cell Carcinoma detected. It’s usually treatable but requires medical diagnosis."
    },
    "benign": {
      color: "orange",
      advice: "🟠 The lesion appears benign — not cancerous, but periodic checkups are recommended."
    },
    "healthy": {
      color: "green",
      advice: "✅ Great! Your skin looks healthy with no signs of cancer."
    },
    "invalid": {
      color: "gray",
      advice: "⚠️ Invalid image detected. Please upload a clear dermatoscopic skin image for accurate results."
    }
  };

  // Get prediction details or fallback defaults
  const { color, advice } = classDetails[prediction] || {
    color: "black",
    advice: "No additional information available."
  };

  return (
    <div
      className="result-card"
      style={{
        border: `2px solid ${color}`,
        borderRadius: "12px",
        padding: "20px",
        backgroundColor: "#fff",
        boxShadow: `0px 0px 10px ${color}66`,
      }}
    >
      <h2 style={{ color }}>Diagnosis Result</h2>
      <p className="prediction" style={{ color, fontWeight: "bold" }}>
        {result.prediction}
      </p>
      <p className="confidence" style={{ color }}>
        Confidence: {parseFloat(result.confidence).toFixed(2)}%
      </p>
      <p className="advice" style={{ marginTop: "10px" }}>
        <strong>Suggestion:</strong> {advice}
      </p>
    </div>
  );
}

export default ResultCard;
