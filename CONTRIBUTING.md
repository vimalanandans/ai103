# Contributing to AI-103: Developing AI Apps and Agents on Azure

Thank you for contributing. Keep changes focused, reproducible, accessible, and easy to review.

---

## 📝 How to Contribute

### 1. Open an Issue
- **Found a bug, typo, or have a suggestion?**
  - Open an issue using the GitHub Issues tab.
  - Be explicit: include steps to reproduce, screenshots, or links if possible.
  - Tag your issue (e.g., `bug`, `enhancement`, `question`).

### 2. Submit a Pull Request (PR)
- **Ready to make a change?**
  - Fork the repo and create a new branch (`feature/your-feature` or `fix/your-fix`).
  - Follow the architecture and content boundaries in [`AGENTS.md`](AGENTS.md).
  - Update the owning README and use the repository's `.env.example` convention where a demo needs configuration.
  - Run the validation command documented by the changed component and report its result.
  - Open a PR against `main` with a clear, descriptive title and summary.
  - Reference any related issues in your PR description.

### 3. Add a New Demo App or Lesson Example
- Place new code in the appropriate `lessons/XX-lesson-title/` folder.
- Include a README.md with:
  - What the demo does
  - Setup instructions
  - Required environment variables (add to `.env.example`; never commit `.env`)
  - Any teaching notes or troubleshooting tips
- Keep code DRY, clear, and well-commented.

### 4. Ask for Help
- Stuck? Open an issue or reach out on Discord (`timwarner1`).
- All questions are welcome—no such thing as a silly question here!

---

## 🧑‍🎓 Code Style & Best Practices
- Use clear, descriptive variable and function names.
- Prefer environment variables over hard-coded secrets or endpoints.
- Follow the repo's `.gitattributes` and `.env.example` conventions.
- Write accessible, neurodivergent-friendly documentation.
- Keep PRs focused—one fix or feature per PR is best.

---

## 🤝 Code of Conduct
By participating, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). We are committed to a welcoming, inclusive, and delightful community for all.
