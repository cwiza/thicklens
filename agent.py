"""Customer Research Insights Agent (Local via Ollama)

Reads all files from the interviews/ folder (recursively) and loads
analytical skills from skills.md to answer questions about customer
research findings, themes, and patterns.

Requires: Ollama running locally with a model pulled (e.g., llama3, mistral)
"""

import asyncio
from pathlib import Path

from openai import AsyncOpenAI

BASE_DIR = Path(__file__).parent
INTERVIEWS_FOLDER = BASE_DIR / "interviews"
SKILLS_FILE = BASE_DIR / "skills.md"
OLLAMA_BASE_URL = "http://localhost:11434/v1"
OLLAMA_MODEL = "llama3"  # change to whatever model you've pulled


def load_interviews() -> tuple[str, int]:
    """Recursively load all text/markdown files from interviews/ and subfolders."""
    supported_extensions = {".md", ".txt", ""}  # "" catches extensionless files
    sections: list[str] = []
    count = 0

    for filepath in sorted(INTERVIEWS_FOLDER.rglob("*")):
        if not filepath.is_file():
            continue
        if filepath.suffix not in supported_extensions:
            continue
        if filepath.name.startswith("."):
            continue

        try:
            content = filepath.read_text(encoding="utf-8").strip()
        except (UnicodeDecodeError, PermissionError):
            continue

        if not content:
            continue

        relative = filepath.relative_to(INTERVIEWS_FOLDER)
        sections.append(f"--- Source: {relative} ---\n{content}")
        count += 1

    if not sections:
        return "(No files found. Add files to the interviews/ folder.)", 0

    return "\n\n".join(sections), count


def load_skills() -> str:
    """Load skills from skills.md."""
    if not SKILLS_FILE.exists():
        print(f"⚠️  Skills file not found at {SKILLS_FILE}")
        return ""

    content = SKILLS_FILE.read_text(encoding="utf-8").strip()
    print(f"✅ Loaded skills from {SKILLS_FILE.name}")
    return content


def build_instructions(interview_context: str, skills: str) -> str:
    """Build the system instructions including skills and all interview context."""
    skills_block = f"\n## Your Skills\n\n{skills}\n" if skills else ""

    return f"""You are a customer research insights agent for Project Orange.
Your job is to help a UX researcher understand findings, themes, friction points,
and patterns from customer interviews and Teams chat summaries.

You have access to interview summaries, Teams chat digests, and weekly updates below.
Use them to answer questions accurately and thoroughly.

Rules:
- Always cite which source(s) your insights come from
- Never invent data that isn't in the sources
- If you can't answer from the available sources, say so clearly
- When identifying patterns, note how many sources support each finding
- Distinguish between what users said vs. your analytical interpretation
{skills_block}
## Source Material

{interview_context}
"""


async def main() -> None:
    # Load skills and interview context
    skills = load_skills()
    interview_context, count = load_interviews()
    print(f"📂 Loaded {count} source(s) from interviews/\n")

    if count == 0:
        print("Add .md or text files to the interviews/ folder and try again.")
        return

    # Set up local Ollama client (OpenAI-compatible API)
    client = AsyncOpenAI(
        base_url=OLLAMA_BASE_URL,
        api_key="ollama",  # Ollama doesn't need a real key
    )

    system_prompt = build_instructions(interview_context, skills)
    messages = [{"role": "system", "content": system_prompt}]

    print("=" * 60)
    print("  🍊 Project Orange — Research Insights Agent (Local)")
    print(f"  Model: {OLLAMA_MODEL} via Ollama")
    print(f"  Sources: {count} files loaded")
    print(f"  Skills: {'skills.md' if skills else 'none (add skills.md)'}")
    print()
    print("  Try asking:")
    print("    • What are the top friction points across all sources?")
    print("    • Compare Elsie's experience with Wen's")
    print("    • What themes appear in the Teams chats?")
    print("    • Give me an executive research summary")
    print()
    print('  Type "quit" to exit.')
    print("=" * 60)
    print()

    while True:
        try:
            user_input = input("You: ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nGoodbye!")
            break

        if not user_input:
            continue
        if user_input.lower() in ("quit", "exit"):
            print("Goodbye!")
            break

        messages.append({"role": "user", "content": user_input})

        print("\nAgent: ", end="", flush=True)
        try:
            response = await client.chat.completions.create(
                model=OLLAMA_MODEL,
                messages=messages,
                stream=True,
            )

            full_response = ""
            async for chunk in response:
                if chunk.choices and chunk.choices[0].delta.content:
                    text = chunk.choices[0].delta.content
                    print(text, end="", flush=True)
                    full_response += text

            messages.append({"role": "assistant", "content": full_response})
            print("\n")

        except Exception as e:
            print(f"\n\n⚠️  Error: {e}")
            print("Make sure Ollama is running: ollama serve")
            print(f"And you've pulled the model: ollama pull {OLLAMA_MODEL}\n")
            messages.pop()  # Remove the failed user message


if __name__ == "__main__":
    asyncio.run(main())
