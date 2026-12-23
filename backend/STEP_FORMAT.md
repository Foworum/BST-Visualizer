# BST playback format

Each operation returns `initialRoot`, `steps`, and the final `root` alongside its result data.
Start playback from `initialRoot`. Apply steps in order. When a step has its own
`root` property, replace the displayed tree with that snapshot. A snapshot may
be `null` when the last node is removed. To move backward, replay from
`initialRoot` through the selected step.

Every step has `type`, `data` (the node value or the searched value for
`not-found`), and `message`. Only steps that change the tree carry `root`.
Snapshots are copies and do not change when the tree is modified later.

| Types | Meaning |
| --- | --- |
| `visit`, `compare`, `go-left`, `go-right` | Inspect or move from the current node |
| `insert` | A node was inserted, with the updated tree |
| `duplicate`, `found`, `not-found` | Operation outcome |
| `traverse` | Visit a node in the requested traversal order |
| `delete` | Highlight the target before removal |
| `find-successor`, `visit-successor`, `successor-found` | Find the replacement for a node with two children |
| `remove`, `replace` | Apply the deletion or replacement, with the updated tree |
