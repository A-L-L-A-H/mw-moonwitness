# Addon `orm-whatsapp`

Source fingerprint: `3d9f1036ebb14018a134dce2ad495c12889d7013aa1ddcde003fd34dfe81f377`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.14.0`; dependencies: `base`.

Models: 13; declared views: 3; menu entries: 4; seed rows: 8.

| Model                         | Table                           | Field                       | Kind      | Required | Optional | Default    | Relation                |
| ----------------------------- | ------------------------------- | --------------------------- | --------- | -------- | -------- | ---------- | ----------------------- |
| `whatsapp.account`            | `whatsapp_accounts`             | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.account`            | `whatsapp_accounts`             | `gateway_device_id`         | string    | No       | Yes      | No         | —                       |
| `whatsapp.account`            | `whatsapp_accounts`             | `last_error`                | string    | No       | Yes      | No         | —                       |
| `whatsapp.account`            | `whatsapp_accounts`             | `phone_number`              | string    | No       | Yes      | No         | —                       |
| `whatsapp.account`            | `whatsapp_accounts`             | `qr_code`                   | text      | No       | Yes      | No         | —                       |
| `whatsapp.account`            | `whatsapp_accounts`             | `status`                    | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `account`                   | belongsTo | Yes      | No       | No         | `whatsapp.account`      |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `assigned_team_id`          | integer   | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `assigned_user_id`          | integer   | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `contact_avatar_key`        | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `contact_avatar_picture_id` | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `contact_picture_id`        | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `contact_profile_synced_at` | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `contact_status`            | text      | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `contact_verified_name`     | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_avatar_key`          | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_avatar_picture_id`   | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_is_announce`         | boolean   | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_is_ephemeral`        | boolean   | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_is_locked`           | boolean   | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_metadata_synced_at`  | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_participant_count`   | integer   | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_participants_json`   | text      | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `group_topic`               | text      | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `history_sync_offset`       | integer   | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `is_archived`               | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `is_group`                  | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `is_pinned`                 | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `jid`                       | string    | Yes      | No       | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `last_message`              | text      | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `last_message_at`           | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `last_message_sync_at`      | string    | No       | Yes      | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `name`                      | string    | Yes      | No       | No         | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `unread_count`              | integer   | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation`       | `whatsapp_conversations`        | `work_state`                | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.conversation.alias` | `whatsapp_conversation_aliases` | `alias_jid`                 | string    | Yes      | No       | No         | —                       |
| `whatsapp.conversation.alias` | `whatsapp_conversation_aliases` | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.conversation.alias` | `whatsapp_conversation_aliases` | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.conversation.label` | `whatsapp_conversation_labels`  | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.conversation.label` | `whatsapp_conversation_labels`  | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.conversation.label` | `whatsapp_conversation_labels`  | `label`                     | belongsTo | Yes      | No       | No         | `whatsapp.label`        |
| `whatsapp.conversation.read`  | `whatsapp_conversation_reads`   | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.conversation.read`  | `whatsapp_conversation_reads`   | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.conversation.read`  | `whatsapp_conversation_reads`   | `last_read_at`              | string    | Yes      | No       | No         | —                       |
| `whatsapp.conversation.read`  | `whatsapp_conversation_reads`   | `last_read_message_id`      | integer   | Yes      | No       | No         | —                       |
| `whatsapp.conversation.read`  | `whatsapp_conversation_reads`   | `user_id`                   | integer   | Yes      | No       | No         | —                       |
| `whatsapp.group.creation`     | `whatsapp_group_creations`      | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.group.creation`     | `whatsapp_group_creations`      | `group_jid`                 | string    | No       | Yes      | No         | —                       |
| `whatsapp.group.creation`     | `whatsapp_group_creations`      | `idempotency_key`           | string    | Yes      | No       | No         | —                       |
| `whatsapp.group.creation`     | `whatsapp_group_creations`      | `request_hash`              | string    | Yes      | No       | No         | —                       |
| `whatsapp.group.creation`     | `whatsapp_group_creations`      | `status`                    | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.group.join`         | `whatsapp_group_joins`          | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.group.join`         | `whatsapp_group_joins`          | `group_jid`                 | string    | No       | Yes      | No         | —                       |
| `whatsapp.group.join`         | `whatsapp_group_joins`          | `group_name`                | string    | No       | Yes      | No         | —                       |
| `whatsapp.group.join`         | `whatsapp_group_joins`          | `idempotency_key`           | string    | Yes      | No       | No         | —                       |
| `whatsapp.group.join`         | `whatsapp_group_joins`          | `request_hash`              | string    | Yes      | No       | No         | —                       |
| `whatsapp.group.join`         | `whatsapp_group_joins`          | `status`                    | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `action`                    | enum      | Yes      | No       | No         | —                       |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `idempotency_key`           | string    | Yes      | No       | No         | —                       |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `participants_json`         | text      | Yes      | No       | No         | —                       |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `request_hash`              | string    | Yes      | No       | No         | —                       |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `result_json`               | text      | No       | Yes      | No         | —                       |
| `whatsapp.group.operation`    | `whatsapp_group_operations`     | `status`                    | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.internal_note`      | `whatsapp_internal_notes`       | `body`                      | text      | Yes      | No       | No         | —                       |
| `whatsapp.internal_note`      | `whatsapp_internal_notes`       | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.internal_note`      | `whatsapp_internal_notes`       | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.internal_note`      | `whatsapp_internal_notes`       | `user_id`                   | integer   | Yes      | No       | No         | —                       |
| `whatsapp.label`              | `whatsapp_labels`               | `color`                     | string    | No       | Yes      | [redacted] | —                       |
| `whatsapp.label`              | `whatsapp_labels`               | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.label`              | `whatsapp_labels`               | `name`                      | string    | Yes      | No       | No         | —                       |
| `whatsapp.label`              | `whatsapp_labels`               | `normalized_name`           | string    | Yes      | No       | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `account`                   | belongsTo | Yes      | No       | No         | `whatsapp.account`      |
| `whatsapp.message`            | `whatsapp_messages`             | `attempt_count`             | integer   | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.message`            | `whatsapp_messages`             | `content`                   | text      | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.message`            | `whatsapp_messages`             | `direction`                 | enum      | Yes      | No       | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `external_id`               | string    | Yes      | No       | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `forward_from_external_id`  | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `idempotency_key`           | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `is_deleted`                | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `is_edited`                 | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `is_forwarded`              | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `last_error`                | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `media_file_name`           | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `media_key`                 | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `media_mime_type`           | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `media_scan_status`         | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `media_size_bytes`          | integer   | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `media_thumbnail_key`       | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `message_type`              | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `provider_type`             | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `reactions`                 | text      | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `reply_to_external_id`      | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `reply_to_message_id`       | integer   | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `request_hash`              | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `retryable`                 | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `sender_display_name`       | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `sender_jid`                | string    | No       | Yes      | No         | —                       |
| `whatsapp.message`            | `whatsapp_messages`             | `status`                    | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `account`                   | belongsTo | Yes      | No       | No         | `whatsapp.account`      |
| `whatsapp.status`             | `whatsapp_statuses`             | `allow_reshare`             | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `attempt_count`             | integer   | No       | Yes      | [redacted] | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.status`             | `whatsapp_statuses`             | `content`                   | text      | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `external_id`               | string    | Yes      | No       | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `idempotency_key`           | string    | Yes      | No       | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `last_error`                | string    | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `media_file_name`           | string    | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `media_key`                 | string    | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `media_mime_type`           | string    | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `media_size_bytes`          | integer   | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `published_at`              | string    | No       | Yes      | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `request_hash`              | string    | Yes      | No       | No         | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `retryable`                 | boolean   | No       | Yes      | [redacted] | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `status`                    | enum      | No       | Yes      | [redacted] | —                       |
| `whatsapp.status`             | `whatsapp_statuses`             | `status_type`               | enum      | Yes      | No       | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `company`                   | belongsTo | Yes      | No       | No         | `base.company`          |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `consumed_message_id`       | integer   | No       | Yes      | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `content_type`              | string    | Yes      | No       | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `conversation`              | belongsTo | Yes      | No       | No         | `whatsapp.conversation` |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `expires_at`                | string    | Yes      | No       | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `file_name`                 | string    | Yes      | No       | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `size_bytes`                | integer   | Yes      | No       | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `storage_key`               | string    | Yes      | No       | No         | —                       |
| `whatsapp.upload.ticket`      | `whatsapp_upload_tickets`       | `user_id`                   | integer   | Yes      | No       | No         | —                       |

## Menus and seed coverage

| Menu model              | Label        | Group     | Sequence | Visibility       |
| ----------------------- | ------------ | --------- | -------: | ---------------- |
| `whatsapp.account`      | account      | Technical |      520 | Development mode |
| `whatsapp.conversation` | conversation | Technical |      521 | Development mode |
| `whatsapp.message`      | message      | Technical |      522 | Development mode |
| `whatsapp.status`       | status       | Technical |      523 | Development mode |

- Seed coverage: `base.model_access` has 8 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference         | Model                   | Read | Create | Write | Delete |
| ----------------------- | ----------------------- | ---- | ------ | ----- | ------ |
| `base.group_superadmin` | `whatsapp.account`      | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `whatsapp.conversation` | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `whatsapp.message`      | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `whatsapp.status`       | Yes  | Yes    | Yes   | Yes    |
| `base.group_user`       | `whatsapp.account`      | Yes  | No     | No    | No     |
| `base.group_user`       | `whatsapp.conversation` | Yes  | No     | No    | No     |
| `base.group_user`       | `whatsapp.message`      | Yes  | No     | No    | No     |
| `base.group_user`       | `whatsapp.status`       | Yes  | No     | No    | No     |
