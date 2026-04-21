# NutriGen - AI-Powered Dietary Assistant

## Vertical Chosen
Smart solution that helps individuals make better food choices and build healthier eating habits by leveraging contextual inputs and user behavior.

## Approach and Logic
NutriGen uses the Google Gemini AI (2.5 Flash) via a Node.js Express backend. The human interface allows users to input their physiological context (age, weight targets) and lifestyle boundaries (dietary restrictions). This context strongly influences the GenAI constraints through a dynamically injected system instruction set, guaranteeing all future advice is compliant with the individual’s physical reality.

It enables highly logical, context-aware decision making for daily dietary choices, preventing generic web-lookup health habits that do not apply to the user's direct body weight.

## Features
- **Dynamic Context Engine**: Live adjust parameters; the AI Assistant immediately understands and tailors advice accordingly.
- **Gemini API Service Integration**: Uses state-of-the-art zero-shot capabilities to predict optimal meal patterns.
- **Aesthetic First UI**: Includes smooth micro-animations and a glassmorphism design that ensures accessibility and visually reinforces "clean eating".
- **Docker Cloud Run Ready**: Built-in Dockerfile allows for 0-config deployments onto serverless architecture.

## Getting Started

1. Install Node.js Dependencies:
```bash
npm install
```

2. Start the Backend & Frontend File Server:
```bash
npm start
```

3. Open `http://localhost:8080` in your browser.
4. Set your settings and enter your Gemini API Key in the left pane to initialize NutriGen.

## Assumptions
- Code meets repository constraints (< 1 MB size). It utilizes pure Vanilla JS / CSS without large uncompiled CSS libraries.
- The user handles API key management on the client side since this is aimed at rapid hackathon deployment.
