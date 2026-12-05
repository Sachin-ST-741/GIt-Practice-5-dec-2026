const gitCommands = [
  { name: "git status", category: "Basics", description: "Shows changed, staged, and untracked files in the current working tree.", syntax: "git status" },
  { name: "git init", category: "Basics", description: "Creates a new Git repository in the current directory.", syntax: "git init" },
  { name: "git clone", category: "Basics", description: "Downloads an existing repository and its history to a local folder.", syntax: "git clone <repository-url>" },
  { name: "git add", category: "Staging", description: "Adds file changes to the staging area before a commit.", syntax: "git add <file>" },
  { name: "git add .", category: "Staging", description: "Stages all changed files in the repository.", syntax: "git add ." },
  { name: "git commit", category: "Commit", description: "Records staged changes with a descriptive message.", syntax: "git commit -m \"message\"" },
  { name: "git commit --amend", category: "Commit", description: "Updates the most recent commit with new changes or a new message.", syntax: "git commit --amend -m \"new message\"" },
  { name: "git log", category: "History", description: "Displays repository commit history.", syntax: "git log --oneline --graph --decorate --all" },
  { name: "git diff", category: "Changes", description: "Shows unstaged changes between files and the index.", syntax: "git diff" },
  { name: "git diff --staged", category: "Changes", description: "Shows changes that are staged and ready to commit.", syntax: "git diff --staged" },
  { name: "git branch", category: "Branches", description: "Lists branches or creates, renames, or deletes branches.", syntax: "git branch" },
  { name: "git switch", category: "Branches", description: "Switches to an existing branch; Git 2.23 and newer.", syntax: "git switch <branch-name>" },
  { name: "git switch -c", category: "Branches", description: "Creates a new branch and switches to it.", syntax: "git switch -c <branch-name>" },
  { name: "git checkout", category: "Branches", description: "Switches branches or restores working-tree files.", syntax: "git checkout <branch-name>" },
  { name: "git merge", category: "Branches", description: "Merges another branch into the current branch.", syntax: "git merge <branch-name>" },
  { name: "git rebase", category: "Branches", description: "Replays commits onto another base to create a linear history.", syntax: "git rebase <branch-name>" },
  { name: "git rebase -i", category: "Branches", description: "Starts an interactive rebase to edit, squash, or reorder commits.", syntax: "git rebase -i HEAD~<number>" },
  { name: "git pull", category: "Remote", description: "Fetches remote changes and integrates them into the current branch.", syntax: "git pull origin <branch-name>" },
  { name: "git push", category: "Remote", description: "Uploads local commits to a remote branch.", syntax: "git push origin <branch-name>" },
  { name: "git push -u", category: "Remote", description: "Uploads commits and sets the remote branch as the upstream branch.", syntax: "git push -u origin <branch-name>" },
  { name: "git fetch", category: "Remote", description: "Downloads remote refs and objects without changing local files.", syntax: "git fetch --all --prune" },
  { name: "git remote -v", category: "Remote", description: "Lists configured remote repositories and their URLs.", syntax: "git remote -v" },
  { name: "git stash", category: "Stash", description: "Temporarily saves uncommitted changes.", syntax: "git stash push -m \"message\"" },
  { name: "git stash list", category: "Stash", description: "Lists saved stash entries.", syntax: "git stash list" },
  { name: "git stash pop", category: "Stash", description: "Restores the latest stash and removes it from the stash list.", syntax: "git stash pop" },
  { name: "git reset", category: "Restore", description: "Moves HEAD and optionally changes the index or working tree.", syntax: "git reset --mixed HEAD~1" },
  { name: "git reset --soft", category: "Restore", description: "Moves HEAD but keeps changes staged for a new commit.", syntax: "git reset --soft HEAD~1" },
  { name: "git reset --hard", category: "Restore", description: "Moves HEAD and discards tracked working-tree changes. Use carefully.", syntax: "git reset --hard HEAD" },
  { name: "git restore", category: "Restore", description: "Restores working-tree files from HEAD or another source.", syntax: "git restore <file>" },
  { name: "git restore --staged", category: "Restore", description: "Removes files from the staging area without deleting changes.", syntax: "git restore --staged <file>" },
  { name: "git revert", category: "Restore", description: "Creates a new commit that safely reverses a previous commit.", syntax: "git revert <commit-id>" },
  { name: "git cherry-pick", category: "History", description: "Applies the changes from a specific commit onto the current branch.", syntax: "git cherry-pick <commit-id>" },
  { name: "git reflog", category: "History", description: "Shows recent HEAD and branch movements, useful for recovering commits.", syntax: "git reflog" },
  { name: "git clean", category: "Cleanup", description: "Deletes untracked files or directories. Preview with --dry-run first.", syntax: "git clean -n" },
  { name: "git tag", category: "Release", description: "Lists, creates, or deletes named points in history.", syntax: "git tag" },
  { name: "git show", category: "History", description: "Shows information and changes for a commit or object.", syntax: "git show <commit-id>" }
];

const style = document.createElement("style");
style.textContent = `
  :root{--git-orange:#f05033;--ink:#1f2937;--muted:#64748b;--line:#e2e8f0;--bg:#f8fafc}
  .git-app{max-width:1100px;margin:20px auto;padding:20px;font-family:Inter,Segoe UI,Arial,sans-serif;color:var(--ink)}
  .git-hero{text-align:center;padding:30px 18px 24px}.git-hero h1{margin:0 0 8px;font-size:clamp(28px,5vw,44px)}.git-hero p{color:var(--muted);margin:0 0 20px}
  .git-search-wrap{position:relative;max-width:720px;margin:auto}.git-search{width:100%;box-sizing:border-box;padding:15px 18px;border:2px solid var(--line);border-radius:12px;font-size:16px}.git-search:focus{outline:none;border-color:var(--git-orange);box-shadow:0 0 0 4px #f0503314}
  .git-meta{display:flex;justify-content:space-between;align-items:center;margin:22px 0 12px;color:var(--muted)}
  .git-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}.git-card{background:white;border:1px solid var(--line);border-radius:14px;padding:16px;box-shadow:0 6px 18px rgba(15,23,42,.05)}
  .git-card-top{display:flex;justify-content:space-between;gap:8px}.git-category{color:var(--git-orange);font-size:12px;font-weight:700;text-transform:uppercase}.git-copy{border:0;background:#f1f5f9;border-radius:7px;padding:6px 9px;cursor:pointer}
  .git-name{margin:8px 0 6px;color:#111827;font-size:17px}.git-syntax{display:block;margin:8px 0;padding:10px;background:#111827;color:#f8fafc;border-radius:8px;overflow-wrap:anywhere;font-family:Consolas,monospace}.git-description{color:var(--muted);line-height:1.5;font-size:14px}.git-empty{text-align:center;color:var(--muted);padding:30px}
  @media(max-width:600px){.git-app{padding:10px}.git-meta{align-items:flex-start}.git-card{padding:14px}}
`;
document.head.appendChild(style);

function renderGitApp() {
  const existing = document.querySelector("#git-app");
  const app = existing || document.createElement("main");
  if (!existing) {
    app.id = "git-app";
    document.body.prepend(app);
  }
  app.className = "git-app";

  app.innerHTML = `
    <section class="git-hero">
      <h1>Git Command Helper</h1>
      <p>Search Git commands or choose a common command below.</p>
      <div class="git-search-wrap">
        <input class="git-search" id="gitSearch" type="search" autocomplete="off" placeholder="Try: commit, rebase, reset, pull, HEAD..." aria-label="Search Git commands">
      </div>
    </section>
    <div class="git-meta"><strong id="gitResultTitle">Most important Git commands</strong><span id="gitCount"></span></div>
    <div class="git-grid" id="gitResults"></div>`;

  const search = app.querySelector("#gitSearch");
  const results = app.querySelector("#gitResults");
  const title = app.querySelector("#gitResultTitle");
  const count = app.querySelector("#gitCount");

  function showCommands(commands, searching = false) {
    title.textContent = searching ? "Search results" : "Most important Git commands";
    count.textContent = `${commands.length} command${commands.length === 1 ? "" : "s"}`;
    if (!commands.length) {
      results.innerHTML = `<div class="git-empty">No matching command found. Try “commit”, “branch”, “stash”, or “rebase”.</div>`;
      return;
    }
    results.innerHTML = commands.map((item, index) => `
      <article class="git-card">
        <div class="git-card-top"><span class="git-category">${item.category}</span><button class="git-copy" type="button" data-index="${gitCommands.indexOf(item)}" aria-label="Copy ${item.syntax}">Copy</button></div>
        <h3 class="git-name">${item.name}</h3>
        <code class="git-syntax">${item.syntax}</code>
        <p class="git-description">${item.description}</p>
      </article>`).join("");
  }

  const popular = gitCommands.filter(item => ["git status","git add","git commit","git log","git branch","git switch -c","git merge","git rebase","git pull","git push","git fetch","git stash","git reset","git restore","git revert","git reflog"].includes(item.name));
  showCommands(popular);

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    if (!query) {
      showCommands(popular);
      return;
    }
    const matches = gitCommands.filter(item =>
      `${item.name} ${item.category} ${item.description} ${item.syntax}`.toLowerCase().includes(query)
    );
    showCommands(matches, true);
  });

  results.addEventListener("click", async event => {
    const button = event.target.closest(".git-copy");
    if (!button) return;
    const item = gitCommands[Number(button.dataset.index)];
    try {
      await navigator.clipboard.writeText(item.syntax);
      button.textContent = "Copied";
      setTimeout(() => button.textContent = "Copy", 1200);
    } catch (_) {
      button.textContent = "Select";
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderGitApp);
} else {
  renderGitApp();
}

window.GitCommandHelper = {
  render: renderGitApp
};

window.dispatchEvent(new CustomEvent("git-command-helper-ready", {
  detail: { render: renderGitApp }
}));
