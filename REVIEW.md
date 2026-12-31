# REVIEW.md

What a reviewer (person or agent) must check here, and how it breaks. Keep it short. Add a line when a bug or a repeated review rejection shows one is missing.

| Area | Why it matters | How it fails |
|---|---|---|
| New API field or endpoint | Server and client deploy separately | The client ships before the server has it |
| `/api/*` proxy | The client is the only public front door | A call that bypasses the proxy, or a server URL baked wrong at build |
| AI insight text | Text is short by design | A layout that assumes long text, or clips Hebrew |
| Screens | Hebrew and English | A string outside `messages/`, or a layout that breaks in RTL |
