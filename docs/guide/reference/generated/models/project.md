# Addon `project`

Source fingerprint: `94680614bc1c7b97a2103c283b42da5a50b168d66c01edcdcccabdb64ddcbe39`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`.

Models: 24; declared views: 24; menu entries: 24; seed rows: 63.

| Model                         | Table                            | Field                       | Kind      | Required | Optional | Default    | Relation                      |
| ----------------------------- | -------------------------------- | --------------------------- | --------- | -------- | -------- | ---------- | ----------------------------- |
| `project.agent_session`       | `project_agent_sessions`         | `agent_name`                | string    | Yes      | No       | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `attempt`                   | integer   | No       | Yes      | [redacted] | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `company`                   | belongsTo | No       | Yes      | No         | `base.company`                |
| `project.agent_session`       | `project_agent_sessions`         | `cost_usd`                  | string    | No       | Yes      | [redacted] | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `ended_at`                  | string    | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `heartbeat_at`              | string    | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `host_id`                   | string    | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `model_id`                  | string    | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `model_tier`                | enum      | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `parent_session_key`        | string    | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `pid`                       | integer   | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.agent_session`       | `project_agent_sessions`         | `session_key`               | string    | Yes      | No       | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `started_at`                | string    | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `status`                    | enum      | No       | Yes      | [redacted] | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `summary`                   | text      | No       | Yes      | No         | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `task`                      | belongsTo | No       | Yes      | No         | `project.task`                |
| `project.agent_session`       | `project_agent_sessions`         | `tokens_in`                 | integer   | No       | Yes      | [redacted] | —                             |
| `project.agent_session`       | `project_agent_sessions`         | `tokens_out`                | integer   | No       | Yes      | [redacted] | —                             |
| `project.comment`             | `project_comments`               | `author`                    | belongsTo | Yes      | No       | No         | `base.user`                   |
| `project.comment`             | `project_comments`               | `author_association`        | enum      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `body`                      | text      | Yes      | No       | No         | —                             |
| `project.comment`             | `project_comments`               | `body_html`                 | text      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `body_text`                 | text      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `created_at`                | string    | Yes      | No       | No         | —                             |
| `project.comment`             | `project_comments`               | `deleted_at`                | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `discussion`                | belongsTo | No       | Yes      | No         | `project.discussion`          |
| `project.comment`             | `project_comments`               | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `github_url`                | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `is_system`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.comment`             | `project_comments`               | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `line`                      | integer   | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `original_position`         | integer   | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `parent_comment`            | belongsTo | No       | Yes      | No         | `project.comment`             |
| `project.comment`             | `project_comments`               | `path`                      | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `position`                  | integer   | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `pull_request`              | belongsTo | No       | Yes      | No         | `project.pull_request`        |
| `project.comment`             | `project_comments`               | `reactions`                 | text      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `replies`                   | hasMany   | No       | Yes      | No         | `project.comment`             |
| `project.comment`             | `project_comments`               | `review_commit_sha`         | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `review_state`              | enum      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `side`                      | enum      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `start_line`                | integer   | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `start_side`                | enum      | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.comment`             | `project_comments`               | `system_action`             | string    | No       | Yes      | No         | —                             |
| `project.comment`             | `project_comments`               | `task`                      | belongsTo | No       | Yes      | No         | `project.task`                |
| `project.comment`             | `project_comments`               | `type`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.comment`             | `project_comments`               | `updated_at`                | string    | Yes      | No       | No         | —                             |
| `project.discussion`          | `project_discussions`            | `answer_chosen_at`          | string    | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `answer_chosen_by`          | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.discussion`          | `project_discussions`            | `answer_comment_id`         | integer   | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `answers`                   | hasMany   | No       | Yes      | No         | `project.comment`             |
| `project.discussion`          | `project_discussions`            | `author`                    | belongsTo | Yes      | No       | No         | `base.user`                   |
| `project.discussion`          | `project_discussions`            | `author_association`        | enum      | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `body`                      | text      | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `body_html`                 | text      | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `category`                  | belongsTo | Yes      | No       | No         | `project.discussion_category` |
| `project.discussion`          | `project_discussions`            | `closed_at`                 | string    | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `comments_count`            | integer   | No       | Yes      | [redacted] | —                             |
| `project.discussion`          | `project_discussions`            | `created_at`                | string    | Yes      | No       | No         | —                             |
| `project.discussion`          | `project_discussions`            | `github_id`                 | string    | Yes      | No       | No         | —                             |
| `project.discussion`          | `project_discussions`            | `github_number`             | integer   | Yes      | No       | No         | —                             |
| `project.discussion`          | `project_discussions`            | `github_url`                | string    | Yes      | No       | No         | —                             |
| `project.discussion`          | `project_discussions`            | `is_locked`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.discussion`          | `project_discussions`            | `is_pinned`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.discussion`          | `project_discussions`            | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `lock_reason`               | enum      | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `locked_at`                 | string    | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.discussion`          | `project_discussions`            | `reactions`                 | text      | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.discussion`          | `project_discussions`            | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.discussion`          | `project_discussions`            | `state_reason`              | enum      | No       | Yes      | No         | —                             |
| `project.discussion`          | `project_discussions`            | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.discussion`          | `project_discussions`            | `title`                     | string    | Yes      | No       | No         | —                             |
| `project.discussion`          | `project_discussions`            | `updated_at`                | string    | Yes      | No       | No         | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `description`               | string    | No       | Yes      | No         | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `emoji`                     | string    | No       | Yes      | No         | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `is_answerable`             | boolean   | No       | Yes      | [redacted] | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `position`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `project`                   | belongsTo | No       | Yes      | No         | `project.project`             |
| `project.discussion_category` | `project_discussion_categories`  | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.discussion_category` | `project_discussion_categories`  | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.discussion_category` | `project_discussion_categories`  | `type`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.escalation`          | `project_escalations`            | `company`                   | belongsTo | No       | Yes      | No         | `base.company`                |
| `project.escalation`          | `project_escalations`            | `decision`                  | enum      | No       | Yes      | No         | —                             |
| `project.escalation`          | `project_escalations`            | `from_tier`                 | enum      | No       | Yes      | No         | —                             |
| `project.escalation`          | `project_escalations`            | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.escalation`          | `project_escalations`            | `reason`                    | text      | Yes      | No       | No         | —                             |
| `project.escalation`          | `project_escalations`            | `resolution_note`           | text      | No       | Yes      | No         | —                             |
| `project.escalation`          | `project_escalations`            | `resolved_at`               | string    | No       | Yes      | No         | —                             |
| `project.escalation`          | `project_escalations`            | `resolved_by`               | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.escalation`          | `project_escalations`            | `session`                   | belongsTo | No       | Yes      | No         | `project.agent_session`       |
| `project.escalation`          | `project_escalations`            | `severity`                  | enum      | No       | Yes      | [redacted] | —                             |
| `project.escalation`          | `project_escalations`            | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.escalation`          | `project_escalations`            | `task`                      | belongsTo | No       | Yes      | No         | `project.task`                |
| `project.escalation`          | `project_escalations`            | `to_tier`                   | enum      | No       | Yes      | No         | —                             |
| `project.field`               | `project_fields`                 | `data_type`                 | enum      | Yes      | No       | No         | —                             |
| `project.field`               | `project_fields`                 | `description`               | string    | No       | Yes      | No         | —                             |
| `project.field`               | `project_fields`                 | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.field`               | `project_fields`                 | `is_hidden`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.field`               | `project_fields`                 | `is_required`               | boolean   | No       | Yes      | [redacted] | —                             |
| `project.field`               | `project_fields`                 | `iteration_config`          | text      | No       | Yes      | No         | —                             |
| `project.field`               | `project_fields`                 | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.field`               | `project_fields`                 | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.field`               | `project_fields`                 | `options`                   | text      | No       | Yes      | No         | —                             |
| `project.field`               | `project_fields`                 | `position`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.field`               | `project_fields`                 | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.field`               | `project_fields`                 | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.iteration`           | `project_iterations`             | `committed_points`          | integer   | No       | Yes      | [redacted] | —                             |
| `project.iteration`           | `project_iterations`             | `completed_points`          | integer   | No       | Yes      | [redacted] | —                             |
| `project.iteration`           | `project_iterations`             | `deleted_at`                | string    | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `description`               | text      | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `end_date`                  | string    | Yes      | No       | No         | —                             |
| `project.iteration`           | `project_iterations`             | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `github_number`             | integer   | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `goal`                      | text      | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `goal_html`                 | text      | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.iteration`           | `project_iterations`             | `rev`                       | string    | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `start_date`                | string    | Yes      | No       | No         | —                             |
| `project.iteration`           | `project_iterations`             | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.iteration`           | `project_iterations`             | `sync_origin`               | enum      | No       | Yes      | No         | —                             |
| `project.iteration`           | `project_iterations`             | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.iteration`           | `project_iterations`             | `title`                     | string    | Yes      | No       | No         | —                             |
| `project.label`               | `project_labels`                 | `category`                  | enum      | No       | Yes      | [redacted] | —                             |
| `project.label`               | `project_labels`                 | `color`                     | string    | Yes      | No       | No         | —                             |
| `project.label`               | `project_labels`                 | `description`               | string    | No       | Yes      | No         | —                             |
| `project.label`               | `project_labels`                 | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.label`               | `project_labels`                 | `github_url`                | string    | No       | Yes      | No         | —                             |
| `project.label`               | `project_labels`                 | `is_default`                | boolean   | No       | Yes      | [redacted] | —                             |
| `project.label`               | `project_labels`                 | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.label`               | `project_labels`                 | `project`                   | belongsTo | No       | Yes      | No         | `project.project`             |
| `project.label`               | `project_labels`                 | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.milestone`           | `project_milestones`             | `closed_at`                 | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `closed_issues`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.milestone`           | `project_milestones`             | `code`                      | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `created_at`                | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `deleted_at`                | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `depends_on_json`           | text      | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `description`               | text      | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `description_html`          | text      | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `due_on`                    | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `external_ref`              | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `github_number`             | integer   | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `github_url`                | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `open_issues`               | integer   | No       | Yes      | [redacted] | —                             |
| `project.milestone`           | `project_milestones`             | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.milestone`           | `project_milestones`             | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.milestone`           | `project_milestones`             | `rev`                       | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `sort_order`                | integer   | No       | Yes      | [redacted] | —                             |
| `project.milestone`           | `project_milestones`             | `spec_file`                 | string    | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.milestone`           | `project_milestones`             | `sync_origin`               | enum      | No       | Yes      | No         | —                             |
| `project.milestone`           | `project_milestones`             | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.milestone`           | `project_milestones`             | `title`                     | string    | Yes      | No       | No         | —                             |
| `project.milestone`           | `project_milestones`             | `updated_at`                | string    | No       | Yes      | No         | —                             |
| `project.pr_assignee`         | `project_pull_request_assignees` | `assigned_at`               | string    | Yes      | No       | No         | —                             |
| `project.pr_assignee`         | `project_pull_request_assignees` | `pull_request`              | belongsTo | Yes      | No       | No         | `project.pull_request`        |
| `project.pr_assignee`         | `project_pull_request_assignees` | `user`                      | belongsTo | Yes      | No       | No         | `base.user`                   |
| `project.pr_label`            | `project_pull_request_labels`    | `label`                     | belongsTo | Yes      | No       | No         | `project.label`               |
| `project.pr_label`            | `project_pull_request_labels`    | `pull_request`              | belongsTo | Yes      | No       | No         | `project.pull_request`        |
| `project.pr_reviewer`         | `project_pull_request_reviewers` | `pull_request`              | belongsTo | Yes      | No       | No         | `project.pull_request`        |
| `project.pr_reviewer`         | `project_pull_request_reviewers` | `requested_at`              | string    | No       | Yes      | No         | —                             |
| `project.pr_reviewer`         | `project_pull_request_reviewers` | `reviewed_at`               | string    | No       | Yes      | No         | —                             |
| `project.pr_reviewer`         | `project_pull_request_reviewers` | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.pr_reviewer`         | `project_pull_request_reviewers` | `team`                      | string    | No       | Yes      | No         | —                             |
| `project.pr_reviewer`         | `project_pull_request_reviewers` | `user`                      | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.project`             | `project_projects`               | `adr_file`                  | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `code`                      | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `company`                   | belongsTo | No       | Yes      | No         | `base.company`                |
| `project.project`             | `project_projects`               | `description`               | text      | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `description_html`          | text      | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `execution_policy_json`     | text      | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `external_ref`              | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `github_number`             | integer   | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `github_owner`              | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `github_repository`         | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `github_url`                | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `is_active`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.project`             | `project_projects`               | `is_archived`               | boolean   | No       | Yes      | [redacted] | —                             |
| `project.project`             | `project_projects`               | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.project`             | `project_projects`               | `rev`                       | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `schema_version`            | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `settings`                  | text      | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `source_kind`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.project`             | `project_projects`               | `sync_origin`               | enum      | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.project`             | `project_projects`               | `target_branch`             | string    | No       | Yes      | No         | —                             |
| `project.project`             | `project_projects`               | `template`                  | enum      | No       | Yes      | [redacted] | —                             |
| `project.project`             | `project_projects`               | `type`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.project`             | `project_projects`               | `visibility`                | enum      | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `additions`                 | integer   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `assignees`                 | hasMany   | No       | Yes      | No         | `project.pr_assignee`         |
| `project.pull_request`        | `project_pull_requests`          | `author`                    | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.pull_request`        | `project_pull_requests`          | `author_association`        | enum      | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `base_ref`                  | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `base_repo`                 | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `base_sha`                  | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `body`                      | text      | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `body_html`                 | text      | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `changed_files`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `checks_status`             | enum      | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `closed_at`                 | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `comments_count`            | integer   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `commits_count`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `created_at`                | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `deletions`                 | integer   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `github_id`                 | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `github_number`             | integer   | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `github_url`                | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `head_ref`                  | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `head_repo`                 | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `head_sha`                  | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `labels`                    | hasMany   | No       | Yes      | No         | `project.pr_label`            |
| `project.pull_request`        | `project_pull_requests`          | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `linked_task`               | belongsTo | No       | Yes      | No         | `project.task`                |
| `project.pull_request`        | `project_pull_requests`          | `merge_commit_sha`          | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `mergeable`                 | enum      | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `merged`                    | boolean   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `merged_at`                 | string    | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `merged_by`                 | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.pull_request`        | `project_pull_requests`          | `milestone`                 | belongsTo | No       | Yes      | No         | `project.milestone`           |
| `project.pull_request`        | `project_pull_requests`          | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.pull_request`        | `project_pull_requests`          | `repository`                | belongsTo | Yes      | No       | No         | `project.repository`          |
| `project.pull_request`        | `project_pull_requests`          | `review_comments_count`     | integer   | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `review_decision`           | enum      | No       | Yes      | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `reviewers`                 | hasMany   | No       | Yes      | No         | `project.pr_reviewer`         |
| `project.pull_request`        | `project_pull_requests`          | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.pull_request`        | `project_pull_requests`          | `title`                     | string    | Yes      | No       | No         | —                             |
| `project.pull_request`        | `project_pull_requests`          | `updated_at`                | string    | Yes      | No       | No         | —                             |
| `project.repository`          | `project_repositories`           | `clone_url`                 | string    | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `default_branch`            | string    | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `description`               | text      | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `forks_count`               | integer   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `full_name`                 | string    | Yes      | No       | No         | —                             |
| `project.repository`          | `project_repositories`           | `github_id`                 | string    | Yes      | No       | No         | —                             |
| `project.repository`          | `project_repositories`           | `has_downloads`             | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `has_issues`                | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `has_pages`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `has_projects`              | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `has_wiki`                  | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `is_archived`               | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `is_disabled`               | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `is_fork`                   | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `is_private`                | boolean   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `languages`                 | text      | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `license`                   | string    | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.repository`          | `project_repositories`           | `open_issues_count`         | integer   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `owner`                     | string    | Yes      | No       | No         | —                             |
| `project.repository`          | `project_repositories`           | `primary_language`          | string    | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `ssh_url`                   | string    | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `stars_count`               | integer   | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.repository`          | `project_repositories`           | `topics`                    | text      | No       | Yes      | No         | —                             |
| `project.repository`          | `project_repositories`           | `url`                       | string    | Yes      | No       | No         | —                             |
| `project.repository`          | `project_repositories`           | `watchers_count`            | integer   | No       | Yes      | [redacted] | —                             |
| `project.status`              | `project_statuses`               | `auto_assign`               | boolean   | No       | Yes      | [redacted] | —                             |
| `project.status`              | `project_statuses`               | `auto_transition`           | text      | No       | Yes      | No         | —                             |
| `project.status`              | `project_statuses`               | `category`                  | enum      | No       | Yes      | [redacted] | —                             |
| `project.status`              | `project_statuses`               | `color`                     | string    | No       | Yes      | No         | —                             |
| `project.status`              | `project_statuses`               | `description`               | string    | No       | Yes      | No         | —                             |
| `project.status`              | `project_statuses`               | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.status`              | `project_statuses`               | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.status`              | `project_statuses`               | `position`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.status`              | `project_statuses`               | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.status`              | `project_statuses`               | `wip_limit`                 | integer   | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `completed_at`              | string    | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `created_items`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.sync_log`            | `project_sync_logs`              | `cursor`                    | string    | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `deleted_items`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.sync_log`            | `project_sync_logs`              | `duration_ms`               | integer   | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `error_items`               | integer   | No       | Yes      | [redacted] | —                             |
| `project.sync_log`            | `project_sync_logs`              | `errors`                    | text      | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `last_error`                | text      | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `project`                   | belongsTo | No       | Yes      | No         | `project.project`             |
| `project.sync_log`            | `project_sync_logs`              | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.sync_log`            | `project_sync_logs`              | `since`                     | string    | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `skipped_items`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.sync_log`            | `project_sync_logs`              | `started_at`                | string    | Yes      | No       | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `status`                    | enum      | No       | Yes      | [redacted] | —                             |
| `project.sync_log`            | `project_sync_logs`              | `total_items`               | integer   | No       | Yes      | [redacted] | —                             |
| `project.sync_log`            | `project_sync_logs`              | `trigger_reason`            | string    | No       | Yes      | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `triggered_by`              | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.sync_log`            | `project_sync_logs`              | `type`                      | enum      | Yes      | No       | No         | —                             |
| `project.sync_log`            | `project_sync_logs`              | `updated_items`             | integer   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `acceptance_criteria_json`  | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `assignees`                 | hasMany   | No       | Yes      | No         | `project.task_assignee`       |
| `project.task`                | `project_tasks`                  | `attempts`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `author`                    | belongsTo | Yes      | No       | No         | `base.user`                   |
| `project.task`                | `project_tasks`                  | `authority_hashes_json`     | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `body`                      | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `body_html`                 | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `closed_at`                 | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `code`                      | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `commit_sha`                | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `company`                   | belongsTo | No       | Yes      | No         | `base.company`                |
| `project.task`                | `project_tasks`                  | `custom_fields`             | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `deleted_at`                | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `delivery_stage`            | enum      | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `dependencies`              | hasMany   | No       | Yes      | No         | `project.task_dependency`     |
| `project.task`                | `project_tasks`                  | `display_code`              | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `due_date`                  | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `estimated_hours`           | integer   | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `evidence_ref`              | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `external_ref`              | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_author_association` | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_locked`             | boolean   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `github_locked_reason`      | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_number`             | integer   | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_repository`         | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_state`              | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `github_url`                | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `is_archived`               | boolean   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `is_pinned`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `iteration`                 | belongsTo | No       | Yes      | No         | `project.iteration`           |
| `project.task`                | `project_tasks`                  | `labels`                    | hasMany   | No       | Yes      | No         | `project.task_label`          |
| `project.task`                | `project_tasks`                  | `last_synced_at`            | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `lock_reason`               | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `locked`                    | boolean   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `logged_hours`              | integer   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `milestone`                 | belongsTo | No       | Yes      | No         | `project.milestone`           |
| `project.task`                | `project_tasks`                  | `model_tier`                | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `number`                    | integer   | Yes      | No       | No         | —                             |
| `project.task`                | `project_tasks`                  | `parent_task`               | belongsTo | No       | Yes      | No         | `project.task`                |
| `project.task`                | `project_tasks`                  | `position`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `priority`                  | enum      | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.task`                | `project_tasks`                  | `project_item_id`           | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `project_number`            | integer   | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `proof_sha256`              | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `pull_requests`             | hasMany   | No       | Yes      | No         | `project.pull_request`        |
| `project.task`                | `project_tasks`                  | `reaction_counts`           | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `reactions`                 | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `remaining_hours`           | integer   | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.task`                | `project_tasks`                  | `rev`                       | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `risk_tier`                 | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `scope_json`                | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `size`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `started_at`                | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `state`                     | enum      | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `state_reason`              | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `status`                    | belongsTo | No       | Yes      | No         | `project.status`              |
| `project.task`                | `project_tasks`                  | `story_points`              | integer   | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `sub_tasks`                 | hasMany   | No       | Yes      | No         | `project.task`                |
| `project.task`                | `project_tasks`                  | `subscribers`               | hasMany   | No       | Yes      | No         | `project.task_subscriber`     |
| `project.task`                | `project_tasks`                  | `sync_error`                | text      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `sync_origin`               | enum      | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `sync_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `target_date`               | string    | No       | Yes      | No         | —                             |
| `project.task`                | `project_tasks`                  | `title`                     | string    | Yes      | No       | No         | —                             |
| `project.task`                | `project_tasks`                  | `type`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.task`                | `project_tasks`                  | `work_status`               | enum      | No       | Yes      | [redacted] | —                             |
| `project.task_assignee`       | `project_task_assignees`         | `assigned_at`               | string    | Yes      | No       | No         | —                             |
| `project.task_assignee`       | `project_task_assignees`         | `assigned_by`               | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.task_assignee`       | `project_task_assignees`         | `role`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.task_assignee`       | `project_task_assignees`         | `task`                      | belongsTo | Yes      | No       | No         | `project.task`                |
| `project.task_assignee`       | `project_task_assignees`         | `user`                      | belongsTo | Yes      | No       | No         | `base.user`                   |
| `project.task_dependency`     | `project_task_dependencies`      | `depends_on_task`           | belongsTo | Yes      | No       | No         | `project.task`                |
| `project.task_dependency`     | `project_task_dependencies`      | `kind`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.task_dependency`     | `project_task_dependencies`      | `task`                      | belongsTo | Yes      | No       | No         | `project.task`                |
| `project.task_label`          | `project_task_labels`            | `added_at`                  | string    | Yes      | No       | No         | —                             |
| `project.task_label`          | `project_task_labels`            | `added_by`                  | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.task_label`          | `project_task_labels`            | `label`                     | belongsTo | Yes      | No       | No         | `project.label`               |
| `project.task_label`          | `project_task_labels`            | `task`                      | belongsTo | Yes      | No       | No         | `project.task`                |
| `project.task_subscriber`     | `project_task_subscribers`       | `reason`                    | enum      | No       | Yes      | [redacted] | —                             |
| `project.task_subscriber`     | `project_task_subscribers`       | `subscribed_at`             | string    | Yes      | No       | No         | —                             |
| `project.task_subscriber`     | `project_task_subscribers`       | `task`                      | belongsTo | Yes      | No       | No         | `project.task`                |
| `project.task_subscriber`     | `project_task_subscribers`       | `user`                      | belongsTo | Yes      | No       | No         | `base.user`                   |
| `project.view`                | `project_views`                  | `created_by`                | belongsTo | No       | Yes      | No         | `base.user`                   |
| `project.view`                | `project_views`                  | `description`               | string    | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `filters`                   | text      | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `github_id`                 | string    | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `group_by`                  | string    | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `group_order`               | text      | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `is_public`                 | boolean   | No       | Yes      | [redacted] | —                             |
| `project.view`                | `project_views`                  | `layout`                    | text      | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `name`                      | string    | Yes      | No       | No         | —                             |
| `project.view`                | `project_views`                  | `position`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.view`                | `project_views`                  | `project`                   | belongsTo | Yes      | No       | No         | `project.project`             |
| `project.view`                | `project_views`                  | `row_height`                | enum      | No       | Yes      | [redacted] | —                             |
| `project.view`                | `project_views`                  | `sort_by`                   | string    | No       | Yes      | No         | —                             |
| `project.view`                | `project_views`                  | `sort_direction`            | enum      | No       | Yes      | [redacted] | —                             |
| `project.view`                | `project_views`                  | `type`                      | enum      | No       | Yes      | [redacted] | —                             |
| `project.view`                | `project_views`                  | `visible_fields`            | text      | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `attempts`                  | integer   | No       | Yes      | [redacted] | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `completed_at`              | string    | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `error`                     | text      | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `error_stack`               | text      | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `github_delivery_id`        | string    | Yes      | No       | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `github_event`              | string    | Yes      | No       | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `github_event_action`       | string    | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `last_attempt_at`           | string    | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `next_retry_at`             | string    | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `payload`                   | text      | Yes      | No       | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `payload_hash`              | string    | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `processed_at`              | string    | No       | Yes      | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `project`                   | belongsTo | No       | Yes      | No         | `project.project`             |
| `project.webhook_event`       | `project_webhook_events`         | `pull_request`              | belongsTo | No       | Yes      | No         | `project.pull_request`        |
| `project.webhook_event`       | `project_webhook_events`         | `received_at`               | string    | Yes      | No       | No         | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `repository`                | belongsTo | No       | Yes      | No         | `project.repository`          |
| `project.webhook_event`       | `project_webhook_events`         | `status`                    | enum      | No       | Yes      | [redacted] | —                             |
| `project.webhook_event`       | `project_webhook_events`         | `task`                      | belongsTo | No       | Yes      | No         | `project.task`                |

## Menus and seed coverage

| Menu model                    | Label                       | Group    | Sequence | Visibility       |
| ----------------------------- | --------------------------- | -------- | -------: | ---------------- |
| `project.agent_session`       | Agent Sessions              | Projects |      220 | Development mode |
| `project.comment`             | project.comment             | Projects |      120 | Development mode |
| `project.discussion`          | Discussions                 | Projects |       90 | Standard         |
| `project.discussion_category` | project.discussion_category | Projects |      130 | Development mode |
| `project.escalation`          | Escalations                 | Projects |      230 | Development mode |
| `project.field`               | Custom Fields               | Projects |      110 | Development mode |
| `project.iteration`           | Iterations/Sprints          | Projects |       50 | Standard         |
| `project.label`               | Labels                      | Projects |       70 | Development mode |
| `project.milestone`           | Milestones                  | Projects |       40 | Standard         |
| `project.pr_assignee`         | project.pr_assignee         | Projects |      140 | Development mode |
| `project.pr_label`            | project.pr_label            | Projects |      150 | Development mode |
| `project.pr_reviewer`         | project.pr_reviewer         | Projects |      160 | Development mode |
| `project.project`             | Projects                    | Projects |       10 | Standard         |
| `project.pull_request`        | Pull Requests               | Projects |       80 | Standard         |
| `project.repository`          | Repositories                | Projects |       20 | Standard         |
| `project.status`              | Board Statuses              | Projects |       60 | Development mode |
| `project.sync_log`            | Sync Logs                   | Projects |      210 | Development mode |
| `project.task`                | Issues & Tasks              | Projects |       30 | Standard         |
| `project.task_assignee`       | project.task_assignee       | Projects |      170 | Development mode |
| `project.task_dependency`     | project.task_dependency     | Projects |      195 | Development mode |
| `project.task_label`          | project.task_label          | Projects |      180 | Development mode |
| `project.task_subscriber`     | project.task_subscriber     | Projects |      190 | Development mode |
| `project.view`                | Project Views               | Projects |      100 | Development mode |
| `project.webhook_event`       | Webhook Events              | Projects |      200 | Development mode |

- Seed coverage: `base.model_access` has 24 declared seed row(s); seed values are not included.
- Seed coverage: `project.comment` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `project.discussion` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.discussion_category` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `project.field` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `project.iteration` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.label` has 6 declared seed row(s); seed values are not included.
- Seed coverage: `project.milestone` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.pr_assignee` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.pr_label` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.pr_reviewer` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.project` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.pull_request` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.repository` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.status` has 4 declared seed row(s); seed values are not included.
- Seed coverage: `project.sync_log` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `project.task` has 3 declared seed row(s); seed values are not included.
- Seed coverage: `project.task_assignee` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `project.task_label` has 3 declared seed row(s); seed values are not included.
- Seed coverage: `project.task_subscriber` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `project.view` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `project.webhook_event` has 1 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference   | Model                         | Read | Create | Write | Delete |
| ----------------- | ----------------------------- | ---- | ------ | ----- | ------ |
| `base.group_user` | `project.agent_session`       | Yes  | No     | No    | No     |
| `base.group_user` | `project.comment`             | Yes  | No     | No    | No     |
| `base.group_user` | `project.discussion`          | Yes  | No     | No    | No     |
| `base.group_user` | `project.discussion_category` | Yes  | No     | No    | No     |
| `base.group_user` | `project.escalation`          | Yes  | No     | No    | No     |
| `base.group_user` | `project.field`               | Yes  | No     | No    | No     |
| `base.group_user` | `project.iteration`           | Yes  | No     | No    | No     |
| `base.group_user` | `project.label`               | Yes  | No     | No    | No     |
| `base.group_user` | `project.milestone`           | Yes  | No     | No    | No     |
| `base.group_user` | `project.pr_assignee`         | Yes  | No     | No    | No     |
| `base.group_user` | `project.pr_label`            | Yes  | No     | No    | No     |
| `base.group_user` | `project.pr_reviewer`         | Yes  | No     | No    | No     |
| `base.group_user` | `project.project`             | Yes  | No     | No    | No     |
| `base.group_user` | `project.pull_request`        | Yes  | No     | No    | No     |
| `base.group_user` | `project.repository`          | Yes  | No     | No    | No     |
| `base.group_user` | `project.status`              | Yes  | No     | No    | No     |
| `base.group_user` | `project.sync_log`            | Yes  | No     | No    | No     |
| `base.group_user` | `project.task`                | Yes  | No     | No    | No     |
| `base.group_user` | `project.task_assignee`       | Yes  | No     | No    | No     |
| `base.group_user` | `project.task_dependency`     | Yes  | No     | No    | No     |
| `base.group_user` | `project.task_label`          | Yes  | No     | No    | No     |
| `base.group_user` | `project.task_subscriber`     | Yes  | No     | No    | No     |
| `base.group_user` | `project.view`                | Yes  | No     | No    | No     |
| `base.group_user` | `project.webhook_event`       | Yes  | No     | No    | No     |
