from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import requests
import uvicorn

app = FastAPI()


class AnalyzeRequest(BaseModel):
    description: str
    sport: str = "General"


@app.post("/api/analyze")
async def analyze_match(request: AnalyzeRequest):
    prompt = (
        f"You are an expert sports analyst AI specializing in {request.sport}. "
        f"Analyze the following match footage description and extract ALL key sports moments.\n\n"
        f"Match Description:\n{request.description}\n\n"
        f"For each key moment, provide:\n"
        f"1. **Timestamp** (estimated time in the match, e.g. 12')\n"
        f"2. **Event Type** (Goal, Foul, Save, Penalty, Red Card, Injury, Substitution, etc.)\n"
        f"3. **Description** (What happened in detail)\n"
        f"4. **Significance** (How it impacted the match — Low / Medium / High / Critical)\n\n"
        f"Format as a Markdown table with columns: Timestamp | Event Type | Description | Significance.\n"
        f"After the table, add a brief '## Match Summary' section with 2-3 sentences summarizing the match narrative and key turning points.\n"
        f"Be thorough — extract every notable moment."
    )

    try:
        payload = {
            "messages": [{"role": "user", "content": prompt}],
            "model": "openai",
            "jsonMode": False
        }

        response = requests.post(
            "https://text.pollinations.ai/",
            json=payload,
            timeout=90
        )

        if response.status_code == 200:
            return {"moments": response.text}
        else:
            raise HTTPException(status_code=500, detail="AI Service Error")

    except requests.exceptions.Timeout:
        raise HTTPException(status_code=504, detail="AI request timed out. Please try again.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Serve static frontend
app.mount("/", StaticFiles(directory="static", html=True), name="static")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
