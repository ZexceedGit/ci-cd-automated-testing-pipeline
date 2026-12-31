# CI/CD Exploration

This is a personal project where I explore CI/CD and learn how to use GitHub Actions. I'm using this repository to try out automated testing, understand how workflows work, and see how code changes are tested before being merged.

So far, I've set up Jest for unit and integration testing, and Playwright for testing how the application works in an actual browser.

## Technologies & Tools

<p align="left">
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">
    <img src="https://img.shields.io/badge/JavaScript-Language-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  </a>
  <a href="https://nodejs.org/">
    <img src="https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
  </a>
  <a href="https://jestjs.io/">
    <img src="https://img.shields.io/badge/Jest-Testing-C21325?logo=jest&logoColor=white" alt="Jest">
  </a>
  <a href="https://playwright.dev/">
    <img src="https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white" alt="Playwright">
  </a>
  <a href="https://git-scm.com/">
    <img src="https://img.shields.io/badge/Git-Version_Control-F05032?logo=git&logoColor=white" alt="Git">
  </a>
  <a href="https://github.com/">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://github.com/features/actions">
    <img src="https://img.shields.io/badge/GitHub_Actions-CI-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions">
  </a>
  <a href="https://pages.github.com/">
    <img src="https://img.shields.io/badge/GitHub_Pages-Hosting-222222?logo=githubpages&logoColor=white" alt="GitHub Pages">
  </a>
  <a href="https://www.docker.com/">
   <img src="https://img.shields.io/badge/Docker-Containerization-2496ED?logo=docker&logoColor=white" alt="Docker">
  </a>
</p>

## CI/CD Workflow

I'm using GitHub Actions to automate the testing process. Whenever I push changes to `main` or create a pull request targeting `main`, the workflow runs automatically.

It installs the project dependencies, sets up the Playwright browser, and runs `npm test`. This runs the Jest tests first, then the Playwright E2E tests.

If one of the tests fails, the deployment job won't proceed. When everything passes and changes are pushed to `main`, the website can be deployed through GitHub Pages.

[View Workflow Runs](https://github.com/ZexceedGit/ci-cd-exploration/actions)


## Docker Exploration
I also added Docker to this project so I can practice using it and explore other DevOps concepts after learning about CI/CD. I'm still getting familiar with how Docker works and how it can be used alongside the development workflow.

## Branch Protection

I also configured a GitHub Ruleset for the `main` branch to make sure changes go through the proper checks before being merged.

- Pull requests are required before merging changes into `main`.
- All automated tests must pass through the `Run All Tests` status check.
- Direct pushes and force pushes to `main` are restricted.
- Branches must be up to date with `main` before merging.

This helps prevent untested changes from going straight into the main branch.

## Testing

For now, I'm working with these testing methods:

- **Unit Testing** – Testing individual JavaScript functions using Jest.
- **Integration Testing** – Checking if different parts of the code work properly together.
- **End-to-End Testing** – Using Playwright to test the calculator by interacting with it through the browser.

To run all tests:

```bash
npm test
```

Or run them separately:

```bash
npm run test:unit
npm run test:e2e
```

## Project Links

- [GitHub Repository](https://github.com/ZexceedGit/ci-cd-exploration)
- [GitHub Actions](https://github.com/ZexceedGit/ci-cd-exploration/actions)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## Project Status

Still a work in progress. I'm using this project to get more familiar with CI/CD, try out other testing methods, and improve the workflow as I learn more.
