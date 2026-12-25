# Source MCP operations

Choose one operation below, then read its page for the exact schema and calling example.

[All categories](index.md) · [Shared calling contract](../mcp-calling.md)

| Operation | When to use it | Effect |
| --- | --- | --- |
| [`project_knowledge_search`](source/project_knowledge_search.md) | Search canonical Octonode documentation and code-authoring guidance before architecture or implementation decisions. | read |
| [`project_git_pull`](source/project_git_pull.md) | Fast-forward the selected computer checkout from its configured Git upstream. | write |
| [`project_context`](source/project_context.md) | List editable files in the bound Octonode project. | read |
| [`project_instructions`](source/project_instructions.md) | Read bounded project agent instructions and Markdown skills from the authorized project, with file revisions and skipped paths. | read |
| [`project_shell_start`](source/project_shell_start.md) | Run a shell command on the bound remote checkout. | write |
| [`project_shell_status`](source/project_shell_status.md) | Inspect a previously admitted remote shell command and its bounded output without running it again. | read |
| [`project_shell_stop`](source/project_shell_stop.md) | Stop an admitted remote shell command and its process group. | write |
| [`project_source_index`](source/project_source_index.md) | Read the bound project's workflow, type, constant, class, and service symbol index. | read |
| [`project_file_read`](source/project_file_read.md) | Read one bounded project-relative file and its revision. | read |
| [`project_file_create`](source/project_file_create.md) | Create a file without overwriting. | write |
| [`project_file_write`](source/project_file_write.md) | Write one project-relative file using its exact base revision. | write |
| [`project_file_rename`](source/project_file_rename.md) | Rename one project-relative file using its exact base revision; fails if the destination exists. | write |
| [`project_file_delete`](source/project_file_delete.md) | Delete one project-relative file using its exact base revision; never delete files unless requested by the user. | write |
| [`project_validate`](source/project_validate.md) | Compile the project. | write |
| [`project_nodes`](source/project_nodes.md) | List up to 100 nodes in the bound project. | read |
| [`project_node_source_read`](source/project_node_source_read.md) | Read one node's TypeScript source and revision. | read |
| [`project_node_source_write`](source/project_node_source_write.md) | Write one node's TypeScript source using its exact base revision. | write |
| [`project_node_signature_write`](source/project_node_signature_write.md) | Write one node's input and output schemas using its exact source revision. | write |
