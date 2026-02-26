<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project: Customer Research Insights Agent

This is a Python-based AI agent that reads markdown interview summaries from a local folder and uses them as context to answer questions about customer research findings, themes, and patterns.

### Tech Stack
- **Language**: Python
- **AI SDK**: Microsoft Agent Framework (`agent-framework-azure-ai`)
- **Model Host**: GitHub Models (free tier)
- **Model**: GPT-4o

### Project Structure
- `agent.py` — Main agent script
- `interviews/` — Folder for markdown interview summaries
- `skills/` — Reusable AI skills (e.g., research question generator)
- `requirements.txt` — Python dependencies
- `.env` — Environment variables (GitHub token)

### How It Works
1. Place markdown (.md) files in the `interviews/` folder — one per customer interview
2. Run `agent.py` to start an interactive chat session
3. Ask questions about your research and the agent will use all interview summaries as context

### Development Notes
- The `--pre` flag is required when installing `agent-framework-azure-ai` (preview)
- A GitHub personal access token is required for GitHub Models
