# RouteCash Backend Schema

This document describes a practical first backend schema for authenticated mobile and web builds.

## Tables

### users

- `id` UUID primary key
- `email` unique, indexed
- `password_hash`
- `full_name`
- `created_at`
- `updated_at`
- `deleted_at` nullable
- `account_status` enum: `active`, `disabled`, `deleted`

### user_consents

- `id` UUID primary key
- `user_id` foreign key to `users`
- `terms_version`
- `privacy_version`
- `accepted_terms_at`
- `accepted_privacy_at`
- `accepted_from_ip` nullable
- `created_at`

### subscriptions

- `id` UUID primary key
- `user_id` foreign key to `users`
- `provider` enum: `apple`, `google`, `stripe`, `manual`
- `plan_key` enum: `free`, `monthly`, `yearly`
- `launch_grandfathered` boolean default false
- `status` enum: `trialing`, `active`, `past_due`, `canceled`, `expired`
- `current_period_start`
- `current_period_end`
- `trial_ends_at` nullable
- `provider_customer_id` nullable
- `provider_subscription_id` nullable
- `created_at`
- `updated_at`

### delivery_entries

- `id` UUID primary key
- `user_id` foreign key to `users`
- `platform_slug`
- `delivery_date`
- `earnings_amount`
- `tips_amount`
- `miles_amount`
- `source_type` enum: `manual`, `import`, `webhook`, `ocr`, `tracked_trip`
- `external_reference` nullable
- `created_at`
- `updated_at`

### tracked_trips

- `id` UUID primary key
- `user_id` foreign key to `users`
- `platform_slug`
- `started_at`
- `ended_at`
- `duration_ms`
- `miles_amount`
- `notes` nullable
- `point_count`
- `created_at`

### trip_points

- `id` UUID primary key
- `tracked_trip_id` foreign key to `tracked_trips`
- `recorded_at`
- `latitude`
- `longitude`
- `accuracy_meters`

### receipts

- `id` UUID primary key
- `user_id` foreign key to `users`
- `image_url` nullable
- `raw_text` nullable
- `merchant_name` nullable
- `category`
- `amount`
- `ocr_status` enum: `pending`, `processed`, `failed`, `manual`
- `created_at`
- `updated_at`

### webhook_events

- `id` UUID primary key
- `user_id` nullable foreign key to `users`
- `platform_slug`
- `event_type`
- `payload_json`
- `verified`
- `received_at`

### account_deletion_requests

- `id` UUID primary key
- `user_id` foreign key to `users`
- `requested_at`
- `completed_at` nullable
- `status` enum: `requested`, `in_progress`, `completed`, `rejected`
- `notes` nullable

## API surface

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/forgot-password`
- `GET /me`
- `DELETE /me`
- `POST /consents`
- `GET /subscription`
- `POST /subscription/checkout`
- `POST /subscription/webhook`
- `GET /delivery-entries`
- `POST /delivery-entries`
- `GET /tracked-trips`
- `POST /tracked-trips`
- `POST /receipts`
- `GET /receipts`
- `POST /webhooks/:platform`

## Compliance notes

- Account deletion should be user-initiated in-app.
- Deletion requests should also be possible outside the app, for example by support form or email.
- Consent records should be versioned and immutable.
- Receipt images and GPS data should be encrypted at rest in production.
