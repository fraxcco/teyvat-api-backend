# Contributing to Teyvat API

Thank you for considering contributing to the Teyvat API, the unofficial data source for Genshin Impact. We appreciate your time and effort in helping us maintain and improve this project!

This document outlines the guidelines for contributing to the API, including reporting issues, submitting pull requests, and coding standards.

## How to Contribute

There are several ways you can contribute to the Teyvat API:

1.  **Reporting Bugs:** Submit issues if you find errors in the code or incorrect/missing data.
2.  **Suggesting Enhancements:** Propose new features or improvements to existing endpoints.
3.  **Submitting Code:** Contribute code fixes, new features, or updated data via Pull Requests (PRs).
4.  **Improving Documentation:** Help us clarify and expand the API documentation

---

## Reporting Bugs and Data Errors

Before submitting a new issue, please **check the existing issues** to see if your problem has already been reported.

### Guidelines for Issues

* **Be Specific:** Clearly describe the bug or the data error.
* **Include Steps to Reproduce:** Provide a clear sequence of steps (e.g., "1. Query the `/characters/xiao` endpoint. 2. Look at the `ascension_materials` array.")
* **Expected vs. Actual:** Describe what you expected to happen and what actually happened (e.g., "Expected output: Primogems. Actual output: Mora.").
* **Environment:** If applicable, include your environment details (Node version, OS).
* **Data Source:** For data errors, always cite the in-game source or the official HoYoverse information that contradicts our data.

---

## Submitting Code Contributions (Pull Requests)

We welcome code contributions! To ensure a smooth review process, please follow these steps.

### 1. Preparation and Setup

1.  **Fork the Repository:** Fork the `teyvat-api-backend` repository to your own GitHub account.
2.  **Clone the Fork:** Clone your fork to your local machine.
3.  **Install Dependencies:** Run `npm install` or `yarn install`.

### 2. Branching

* **Create a New Branch:** Base your work off the `main` branch.
    ```bash
    git checkout main
    git pull origin main
    git checkout -b feature/your-feature-name 
    # or
    git checkout -b fix/issue-number-brief-description
    ```
* **Branch Naming Convention:**
    * `feat/`: For new features or significant enhancements.
    * `fix/`: For bug fixes.
    * `docs/`: For documentation updates.
    * `refactor/`: For code cleanup without changing functionality.

### 3. Code Standards

All submitted code must adhere to the project's quality standards:

* **TypeScript:** All new code must be written in TypeScript.
* **ESLint and Prettier:** Your code must pass all ESLint checks and be formatted according to the Prettier configuration. **Run `npm run lint` and fix any warnings/errors before pushing.**
* **No Explicit `any`:** Avoid using the explicit `any` type whenever possible, as warned in the codebase (e.g., `@typescript-eslint/no-explicit-any`). Use Generics or utility types (like `Partial`, `Record`) for typings.
* **Maintain Consistency:** Follow the existing coding style and architecture (e.g., handling Mongoose documents, utility structures).

### 4. Commit Messages

* **Follow Conventional Commits:** Use the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) specification.
    * **Example Fix:** `fix(utils): prevent null return in orderFields`
    * **Example Feature:** `feat(weapons): add new weapon field data`
    * **Scope:** Use scopes like `users`, `characters`, `artifacts`, `db`, `config`, or `shared/utils`.

### 5. Submitting the Pull Request

1.  **Push Your Changes:** Commit your changes and push your branch to your fork.
    ```bash
    git push origin your-branch-name
    ```
2.  **Open PR:** Open a Pull Request from your branch to the **`main`** branch of the original `teyvat-api-backend` repository.
3.  **PR Description:** Fill out the PR template completely:
    * **Explain the Changes:** What does this PR do? Why is it needed?
    * **Reference Issues:** Link any related issues (e.g., `Fixes #123`).
    * **Screenshots/Testing:** If applicable, include proof of the fix or feature working.

---

## Data Contribution Guidelines

When adding new data (e.g., new weapons, artifacts, or characters), ensure:

1.  **Verification:** The data must be verifiable from official game sources or widely accepted community data.
2.  **Completeness:** All required fields for the respective schema (e.g., `ICharacter`, `IArtifact`) must be populated.
3.  **Field Ordering:** If you are adding a new field to a core object, ensure you update the corresponding `FIELD_ORDER` constant in `src/constants/fieldOrders.ts` to maintain consistent JSON output structure.

We will review your contribution, offer feedback, and merge it once it meets all standards. Thank you for your support!