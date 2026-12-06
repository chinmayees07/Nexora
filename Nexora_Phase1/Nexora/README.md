# Nexora

A Gemini-powered AI chatbot built with Flask, Python, HTML, CSS and JavaScript.

## Requirements
- Python 3.11+
- A Gemini API key from https://aistudio.google.com/apikey

## Run on Windows

1. Open this folder in VS Code.
2. Open Terminal > New Terminal.
3. Create a virtual environment:

   ```powershell
   py -m venv .venv
   .venv\Scripts\activate
   ```

4. Install dependencies:

   ```powershell
   py -m pip install -r requirements.txt
   ```

5. Copy `.env.example` to a new file named `.env`.
6. Open `.env` and replace the placeholder with your Gemini API key.
7. Start Nexora:

   ```powershell
   py app.py
   ```

8. Open http://127.0.0.1:5000 in your browser.

## Important
- Never upload `.env` or share your API key.
- `.env` is excluded by `.gitignore`.
- The chat context is held in the browser during the current page session. Refreshing the page clears it in this Phase 1 version.
- The app sends the most recent 20 messages to Gemini for follow-up context.
- Gemini API availability, model access, quotas and free-tier terms depend on your Google account and region.

## Deploy on Render (free web service)

1. Push this project to a GitHub repository. Ensure `.env` is NOT committed.
2. In Render, choose **New > Web Service** and connect the repository.
3. Use:
   - Runtime: Python 3
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
   - Instance type: Free
4. In the Render service's **Environment** settings, add:
   - `GEMINI_API_KEY` = your real API key
   - `GEMINI_MODEL` = `gemini-3.8-flash` (or a model available to your API key)
5. Deploy.

Free Render services may sleep after inactivity, so the first visit after a quiet period can take longer. The free service filesystem is temporary; this Phase 1 app does not save chat history on the server.
