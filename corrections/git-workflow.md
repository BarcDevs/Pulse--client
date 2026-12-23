# Corrections — Git Workflow

⚠️ Load only when following a link from [[corrections/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 20/12/2026 — Never push --tags when local tags belong to other sessions' commits

**Correct fact:** Before `git push origin --tags`, list the local tags missing on origin and what each points at (`git ls-remote --tags origin` vs `git tag`, `git rev-list -n1 <tag>`). Push only the tag of my own commit by name (`git push origin <tag>`); a tag that points at another session's unpushed commit is never pushed.

**Lesson:** On 2026-12-20 I pushed my google-auth-library commit from a worktree and ran `git push origin --tags`. It also pushed v1.78.1 and v1.79.0, tags of another session's unpushed monitor commits (4325077, 7dc7730), uploading their objects to GitHub without Bar's approval. I deleted both remote tags right away, but the objects may linger until GitHub cleans up. The branch-flow rule says push tags after pushing, but in a shared checkout the local tag list is not mine alone.

**Source:** Bar, 2026-12-20, asked in chat whether the mistake was recorded in corrections
