# Momenta | ⚡ AI Sports Moment Detector

A premium web application that extracts key sports moments from match footage descriptions using AI-powered event detection. No sign-in or API keys required.

![Design](https://img.shields.io/badge/Design-Stadium%20Noir-00e676?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-FastAPI%20%7C%20VanillaJS-blue?style=for-the-badge)

## ✨ Features

- **Free AI Intelligence**: Powered by Pollinations AI — no account or tokens needed.
- **Multi-Sport Support**: Football, Basketball, Cricket, Tennis, F1, MMA, and more.
- **Key Moment Extraction**: Detects goals, fouls, saves, penalties, turnovers, and turning points.
- **Significance Rating**: Each moment rated Low → Critical based on match impact.
- **Premium UI**: Stadium Noir dark mode with broadcast-overlay aesthetics.
- **Instant Copy**: Copy the full analysis to clipboard in one click.

## 🛠️ Technology Stack

- **Backend**: FastAPI (Python 3.10+)
- **Frontend**: Vanilla HTML5, CSS3, JavaScript
- **Markdown**: `marked.js` for real-time AI response rendering
- **AI Core**: Pollinations AI (GPT-4 architecture, free)

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or higher
- `pip` (Python package manager)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd sports-moments-ai
   ```

2. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Running the App

```bash
python app.py
```

Visit: **[http://localhost:8000](http://localhost:8000)**

## 📖 Usage

1. Select the sport type from the dropdown.
2. Describe the match footage or paste commentary into the textarea.
3. Click **Detect Key Moments** (or press `Ctrl+Enter`).
4. Review the AI-extracted moments table with timestamps, events, and significance.
5. Use the **Copy** button to save the analysis.

## 📄 License

Distributed under the MIT License.

---
*Built with ⚡ by Momenta AI Core.*
