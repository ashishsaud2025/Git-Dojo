/**
 * js/data/drill-topics.js
 * TM: for each drill (same order as E), the number of the theory topic its Theory button
 * and hints point to. Positions refer to TH.
 */

const TM = [
  0, // 0. Sandbox  ->  Mental model
  1, // 1. First commit  ->  Commits & staging
  2, // 2. Branch out  ->  Branches & HEAD
  2, // 3. Time travel: detach HEAD  ->  Branches & HEAD
  2, // 4. Back home  ->  Branches & HEAD
  3, // 5. Soft reset  ->  Undoing things
  3, // 6. Hard reset  ->  Undoing things
  1, // 7. Fix the last message  ->  Commits & staging
  3, // 8. Revert a bad commit  ->  Undoing things
  4, // 9. Fast-forward merge  ->  Merging
  4, // 10. Merge conflict  ->  Merging
  5, // 11. Cherry-pick  ->  Cherry-pick & rebase
  5, // 12. Rebase for linear history  ->  Cherry-pick & rebase
  6, // 13. Tag & push  ->  Remotes, push & tags
  5, // 14. Rewrite the past  ->  Cherry-pick & rebase
  3, // 15. Unstage by mistake  ->  Undoing things
  3, // 16. Mixed reset  ->  Undoing things
  6, // 17. Fetch, do not merge  ->  Remotes, push & tags
  6, // 18. Catch up with pull  ->  Remotes, push & tags
  6, // 19. Rejected push  ->  Remotes, push & tags
  3, // 20. Lost commits  ->  Undoing things
  2, // 21. Committed to the wrong branch  ->  Branches & HEAD
  3, // 22. Bad commit already pushed  ->  Undoing things
  4, // 23. Feature branch fell behind  ->  Merging
  1, // 24. Secret in the last commit  ->  Commits & staging
  4, // 25. Teammate edited your line  ->  Merging
  4, // 26. Back out of a conflicted merge  ->  Merging
  4, // 27. Pick a side per file  ->  Merging
  8, // 28. Save your unfinished work  ->  Stash
  8, // 29. Find the right stash  ->  Stash
  8, // 30. Stash conflict  ->  Stash
  8, // 31. Pull blocked by local changes  ->  Stash
  9, // 32. Clean up commit messages  ->  Rewriting history
  9, // 33. Squash noisy commits  ->  Rewriting history
  9, // 34. Drop a debug commit  ->  Rewriting history
  9, // 35. Reorder commits  ->  Rewriting history
  9, // 36. Rebase with a conflict  ->  Rewriting history
  10, // 37. Ignore build artifacts  ->  .gitignore
  10, // 38. Ignore secrets  ->  .gitignore
  10, // 39. Already tracked  ->  .gitignore
  10, // 40. Ignore everything except one file  ->  .gitignore
  12, // 41. Read a commit (git show)  ->  Reading history
  12, // 42. Peek at an old version  ->  Reading history
  12, // 43. Who changed this line? (git blame)  ->  Reading history
  12, // 44. Find the bug with git bisect  ->  Reading history
  12, // 45. The release broke the price  ->  Reading history
  12, // 46. Filter the log  ->  Reading history
  17, // 47. Stage part of a file (git add -p)  ->  Precision tools
  17, // 48. Fold a fix into the right commit  ->  Precision tools
  17, // 49. Transplant a branch (rebase --onto)  ->  Precision tools
  17, // 50. One commit for a whole branch (merge --squash)  ->  Precision tools
  17, // 51. Restore one file from a tag  ->  Precision tools
  17, // 52. Force push the safe way  ->  Precision tools
  17, // 53. Do not clobber a teammate  ->  Precision tools
  17, // 54. Rename with git mv  ->  Precision tools
  17, // 55. Clean untracked files (git clean)  ->  Precision tools
  17, // 56. Identity and aliases (git config)  ->  Precision tools
  17, // 57. Clone a repository  ->  Precision tools
  11, // 58. HEAD is just a file  ->  Under the hood
  11, // 59. A branch is a file  ->  Under the hood
  11, // 60. Recover a file with plumbing  ->  Under the hood
];
