import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`services_body\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_body_order_idx\` ON \`services_body\` (\`_order\`);`)
  await db.run(
    sql`CREATE INDEX \`services_body_parent_id_idx\` ON \`services_body\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`services_faqs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`services_faqs_order_idx\` ON \`services_faqs\` (\`_order\`);`)
  await db.run(
    sql`CREATE INDEX \`services_faqs_parent_id_idx\` ON \`services_faqs\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`services_shorts_urls\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`services_shorts_urls_order_idx\` ON \`services_shorts_urls\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`services_shorts_urls_parent_id_idx\` ON \`services_shorts_urls\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`services\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`slug\` text NOT NULL,
  	\`order_rank\` numeric NOT NULL,
  	\`one_liner\` text NOT NULL,
  	\`is_glanz_pro\` integer DEFAULT false,
  	\`warranty\` text,
  	\`image_asset_id\` integer,
  	\`image_alt\` text,
  	\`legacy_image_url\` text,
  	\`video_url\` text,
  	\`seo_title\` text,
  	\`description\` text NOT NULL,
  	\`og_image_url\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`services_slug_idx\` ON \`services\` (\`slug\`);`)
  await db.run(
    sql`CREATE INDEX \`services_image_image_asset_idx\` ON \`services\` (\`image_asset_id\`);`,
  )
  await db.run(sql`CREATE INDEX \`services_updated_at_idx\` ON \`services\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`services_created_at_idx\` ON \`services\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`articles_tags\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`articles\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`articles_tags_order_idx\` ON \`articles_tags\` (\`_order\`);`)
  await db.run(
    sql`CREATE INDEX \`articles_tags_parent_id_idx\` ON \`articles_tags\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`articles\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`slug\` text NOT NULL,
  	\`description\` text NOT NULL,
  	\`cover_image_asset_id\` integer,
  	\`cover_image_alt\` text,
  	\`legacy_cover_image_url\` text,
  	\`body\` text,
  	\`date\` text NOT NULL,
  	\`author\` text,
  	\`category\` text,
  	\`featured\` integer DEFAULT false,
  	\`reading_time\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`cover_image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`articles_slug_idx\` ON \`articles\` (\`slug\`);`)
  await db.run(
    sql`CREATE INDEX \`articles_cover_image_cover_image_asset_idx\` ON \`articles\` (\`cover_image_asset_id\`);`,
  )
  await db.run(sql`CREATE INDEX \`articles_updated_at_idx\` ON \`articles\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`articles_created_at_idx\` ON \`articles\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`locations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`city\` text NOT NULL,
  	\`country\` text NOT NULL,
  	\`order_rank\` numeric NOT NULL,
  	\`address\` text NOT NULL,
  	\`short_address\` text,
  	\`hours\` text,
  	\`phone\` text,
  	\`whatsapp\` text,
  	\`website\` text,
  	\`map_url\` text,
  	\`embed_url\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`locations_updated_at_idx\` ON \`locations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`locations_created_at_idx\` ON \`locations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`brands\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`slug\` text NOT NULL,
  	\`order_rank\` numeric NOT NULL,
  	\`icon\` text,
  	\`logo_id\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`brands_slug_idx\` ON \`brands\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`brands_logo_idx\` ON \`brands\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`brands_updated_at_idx\` ON \`brands\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`brands_created_at_idx\` ON \`brands\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(
    sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`,
  )
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`services_id\` integer,
  	\`articles_id\` integer,
  	\`locations_id\` integer,
  	\`brands_id\` integer,
  	\`media_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`services_id\`) REFERENCES \`services\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`articles_id\`) REFERENCES \`articles\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`locations_id\`) REFERENCES \`locations\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`brands_id\`) REFERENCES \`brands\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_services_id_idx\` ON \`payload_locked_documents_rels\` (\`services_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_articles_id_idx\` ON \`payload_locked_documents_rels\` (\`articles_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_locations_id_idx\` ON \`payload_locked_documents_rels\` (\`locations_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_brands_id_idx\` ON \`payload_locked_documents_rels\` (\`brands_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(
    sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`,
  )
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(
    sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_same_as\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_same_as_order_idx\` ON \`site_settings_same_as\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_same_as_parent_id_idx\` ON \`site_settings_same_as\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_cookie_consent_categories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_cookie_consent_categories_order_idx\` ON \`site_settings_cookie_consent_categories\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_cookie_consent_categories_parent_id_idx\` ON \`site_settings_cookie_consent_categories\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_main_nav\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_main_nav_order_idx\` ON \`site_settings_main_nav\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_main_nav_parent_id_idx\` ON \`site_settings_main_nav\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_ask_ai_providers\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`url_prefix\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_ask_ai_providers_order_idx\` ON \`site_settings_ask_ai_providers\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_ask_ai_providers_parent_id_idx\` ON \`site_settings_ask_ai_providers\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_contact_prompt_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_contact_prompt_links_order_idx\` ON \`site_settings_contact_prompt_links\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_contact_prompt_links_parent_id_idx\` ON \`site_settings_contact_prompt_links\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_footer_columns_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings_footer_columns\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_footer_columns_links_order_idx\` ON \`site_settings_footer_columns_links\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_footer_columns_links_parent_id_idx\` ON \`site_settings_footer_columns_links\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_footer_columns\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_footer_columns_order_idx\` ON \`site_settings_footer_columns\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_footer_columns_parent_id_idx\` ON \`site_settings_footer_columns\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings_legal_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_legal_links_order_idx\` ON \`site_settings_legal_links\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`site_settings_legal_links_parent_id_idx\` ON \`site_settings_legal_links\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`site_name\` text NOT NULL,
  	\`site_url\` text NOT NULL,
  	\`logo_url\` text,
  	\`logo_asset_id\` integer,
  	\`logo_alt\` text,
  	\`email\` text,
  	\`primary_phone\` text,
  	\`parent_organization\` text,
  	\`business_hours_opens\` text,
  	\`business_hours_closes\` text,
  	\`business_hours_days\` text,
  	\`cookie_consent_heading\` text,
  	\`cookie_consent_body\` text,
  	\`cookie_consent_learn_more\` text,
  	\`cookie_consent_accept\` text,
  	\`cookie_consent_manage\` text,
  	\`cookie_consent_prefs_heading\` text,
  	\`cookie_consent_prefs_body\` text,
  	\`cookie_consent_save\` text,
  	\`cookie_consent_back\` text,
  	\`not_found_heading\` text,
  	\`not_found_body\` text,
  	\`not_found_link_label\` text,
  	\`not_found_link_href\` text,
  	\`form_messages_newsletter_success\` text,
  	\`form_messages_generic_error\` text,
  	\`header_cta_label\` text,
  	\`header_cta_href\` text,
  	\`final_cta_heading\` text,
  	\`final_cta_body\` text,
  	\`final_cta_primary_label\` text,
  	\`final_cta_primary_href\` text,
  	\`final_cta_secondary_label\` text,
  	\`final_cta_secondary_href\` text,
  	\`sticky_bar_label\` text,
  	\`sticky_bar_status\` text,
  	\`sticky_bar_call_label\` text,
  	\`sticky_bar_whatsapp_label\` text,
  	\`ask_ai_heading\` text,
  	\`ask_ai_body\` text,
  	\`ask_ai_prompt\` text,
  	\`contact_prompt_heading\` text,
  	\`contact_prompt_body\` text,
  	\`newsletter_heading\` text,
  	\`newsletter_body\` text,
  	\`newsletter_placeholder\` text,
  	\`newsletter_button_label\` text,
  	\`newsletter_note\` text,
  	\`manage_cookies_label\` text,
  	\`copyright\` text,
  	\`company_line\` text,
  	\`credit_text\` text,
  	\`credit_link_label\` text,
  	\`credit_link_href\` text,
  	\`status_badge_url\` text,
  	\`default_title\` text,
  	\`default_description\` text,
  	\`default_og_image_url\` text,
  	\`default_og_image_alt\` text,
  	\`locale\` text DEFAULT 'en_IN',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`logo_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(
    sql`CREATE INDEX \`site_settings_logo_logo_asset_idx\` ON \`site_settings\` (\`logo_asset_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`home_page_hero_heading_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`home_page_hero_heading_lines_order_idx\` ON \`home_page_hero_heading_lines\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`home_page_hero_heading_lines_parent_id_idx\` ON \`home_page_hero_heading_lines\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`home_page_glanz_pro_features\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`home_page_glanz_pro_features_order_idx\` ON \`home_page_glanz_pro_features\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`home_page_glanz_pro_features_parent_id_idx\` ON \`home_page_glanz_pro_features\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`home_page_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	\`suffix\` text,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_stats_order_idx\` ON \`home_page_stats\` (\`_order\`);`)
  await db.run(
    sql`CREATE INDEX \`home_page_stats_parent_id_idx\` ON \`home_page_stats\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`home_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_subheading\` text,
  	\`hero_primary_label\` text,
  	\`hero_primary_href\` text,
  	\`hero_secondary_label\` text,
  	\`hero_secondary_href\` text,
  	\`hero_image_asset_id\` integer,
  	\`hero_image_alt\` text,
  	\`hero_mobile_image_asset_id\` integer,
  	\`hero_mobile_image_alt\` text,
  	\`standard_eyebrow\` text,
  	\`standard_statement\` text,
  	\`standard_tagline\` text,
  	\`standard_link_label\` text,
  	\`standard_link_href\` text,
  	\`brands_heading\` text,
  	\`services_heading\` text,
  	\`services_link_label\` text,
  	\`services_link_href\` text,
  	\`glanz_pro_label\` text,
  	\`glanz_pro_heading\` text,
  	\`glanz_pro_statement\` text,
  	\`glanz_pro_body\` text,
  	\`glanz_pro_image_asset_id\` integer,
  	\`glanz_pro_image_alt\` text,
  	\`studios_heading\` text,
  	\`studios_link_label\` text,
  	\`studios_link_href\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`hero_image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`hero_mobile_image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`glanz_pro_image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(
    sql`CREATE INDEX \`home_page_hero_image_hero_image_asset_idx\` ON \`home_page\` (\`hero_image_asset_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`home_page_hero_mobile_image_hero_mobile_image_asset_idx\` ON \`home_page\` (\`hero_mobile_image_asset_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`home_page_glanz_pro_image_glanz_pro_image_asset_idx\` ON \`home_page\` (\`glanz_pro_image_asset_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`services_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`intro\` text,
  	\`warranty_label\` text,
  	\`explore_label\` text,
  	\`glanz_pro_badge\` text,
  	\`detail_breadcrumb_home\` text,
  	\`detail_breadcrumb_services\` text,
  	\`detail_powered_by_label\` text,
  	\`detail_protocol_label\` text,
  	\`detail_faq_heading\` text,
  	\`detail_cta_heading\` text,
  	\`detail_cta_body\` text,
  	\`detail_cta_button_prefix\` text,
  	\`detail_shorts_heading\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`about_page_legacy_body\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`about_page_legacy_body_order_idx\` ON \`about_page_legacy_body\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`about_page_legacy_body_parent_id_idx\` ON \`about_page_legacy_body\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`about_page_pillars\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`about_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`about_page_pillars_order_idx\` ON \`about_page_pillars\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`about_page_pillars_parent_id_idx\` ON \`about_page_pillars\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`about_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`intro\` text,
  	\`legacy_eyebrow\` text,
  	\`legacy_heading\` text,
  	\`quote\` text,
  	\`image_asset_id\` integer,
  	\`image_alt\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(
    sql`CREATE INDEX \`about_page_image_image_asset_idx\` ON \`about_page\` (\`image_asset_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brands_page_body\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brands_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brands_page_body_order_idx\` ON \`brands_page_body\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brands_page_body_parent_id_idx\` ON \`brands_page_body\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brands_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`intro\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`locations_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`intro\` text,
  	\`address_label\` text,
  	\`hours_label\` text,
  	\`contact_label\` text,
  	\`whatsapp_label\` text,
  	\`directions_label\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`articles_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`intro\` text,
  	\`all_label\` text,
  	\`read_more_label\` text,
  	\`back_label\` text,
  	\`share_label\` text,
  	\`author_label\` text,
  	\`toc_label\` text,
  	\`search_placeholder\` text,
  	\`no_results_heading\` text,
  	\`no_results_body\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`book_inspection_page_call_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`book_inspection_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`book_inspection_page_call_lines_order_idx\` ON \`book_inspection_page_call_lines\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`book_inspection_page_call_lines_parent_id_idx\` ON \`book_inspection_page_call_lines\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`book_inspection_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`intro\` text,
  	\`call_label\` text,
  	\`whatsapp_label\` text,
  	\`whatsapp_link_label\` text,
  	\`whatsapp_link_href\` text,
  	\`form_heading\` text,
  	\`form_intro\` text,
  	\`fields_name\` text,
  	\`fields_phone\` text,
  	\`fields_phone_placeholder\` text,
  	\`fields_city\` text,
  	\`fields_city_placeholder\` text,
  	\`fields_service\` text,
  	\`fields_service_placeholder\` text,
  	\`fields_date\` text,
  	\`fields_message\` text,
  	\`fields_submit\` text,
  	\`fields_submitting\` text,
  	\`fields_success\` text,
  	\`studios_heading\` text,
  	\`hours_heading\` text,
  	\`hours_days\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`whatsapp_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`intro\` text,
  	\`studio_label\` text,
  	\`chat_label\` text,
  	\`back_link_label\` text,
  	\`back_link_href\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`landing_page_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	\`suffix\` text,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`landing_page_stats_order_idx\` ON \`landing_page_stats\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`landing_page_stats_parent_id_idx\` ON \`landing_page_stats\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`landing_page_features\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`landing_page_features_order_idx\` ON \`landing_page_features\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`landing_page_features_parent_id_idx\` ON \`landing_page_features\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`landing_page_form_labels\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`landing_page_form_labels_order_idx\` ON \`landing_page_form_labels\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`landing_page_form_labels_parent_id_idx\` ON \`landing_page_form_labels\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`landing_page_gallery_embeds\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`landing_page_gallery_embeds_order_idx\` ON \`landing_page_gallery_embeds\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`landing_page_gallery_embeds_parent_id_idx\` ON \`landing_page_gallery_embeds\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`landing_page_footer_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`landing_page_footer_links_order_idx\` ON \`landing_page_footer_links\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`landing_page_footer_links_parent_id_idx\` ON \`landing_page_footer_links\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`landing_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`heading_highlight\` text,
  	\`intro\` text,
  	\`form_eyebrow\` text,
  	\`form_heading\` text,
  	\`form_intro\` text,
  	\`location_option_suffix\` text,
  	\`car_placeholder\` text,
  	\`name_placeholder\` text,
  	\`phone_prefix\` text,
  	\`phone_placeholder\` text,
  	\`submit_label\` text,
  	\`error_required\` text,
  	\`error_phone\` text,
  	\`success_heading\` text,
  	\`success_body\` text,
  	\`success_button\` text,
  	\`lead_source\` text,
  	\`whatsapp_message\` text,
  	\`gallery_eyebrow\` text,
  	\`gallery_heading\` text,
  	\`gallery_intro\` text,
  	\`copyright\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`privacy_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`body\` text,
  	\`back_link_label\` text,
  	\`back_link_href\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`terms_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`heading\` text,
  	\`updated\` text,
  	\`body\` text,
  	\`back_link_label\` text,
  	\`back_link_href\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`brandkit_page_principles\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brandkit_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brandkit_page_principles_order_idx\` ON \`brandkit_page_principles\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_principles_parent_id_idx\` ON \`brandkit_page_principles\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brandkit_page_logos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`usage\` text,
  	\`image_asset_id\` integer,
  	\`image_alt\` text,
  	\`tone\` text DEFAULT 'white',
  	FOREIGN KEY (\`image_asset_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brandkit_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brandkit_page_logos_order_idx\` ON \`brandkit_page_logos\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_logos_parent_id_idx\` ON \`brandkit_page_logos\` (\`_parent_id\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_logos_image_image_asset_idx\` ON \`brandkit_page_logos\` (\`image_asset_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brandkit_page_palette\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`hex\` text,
  	\`usage\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brandkit_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brandkit_page_palette_order_idx\` ON \`brandkit_page_palette\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_palette_parent_id_idx\` ON \`brandkit_page_palette\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brandkit_page_typography\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`name\` text,
  	\`usage\` text,
  	\`sample\` text,
  	\`style\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brandkit_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brandkit_page_typography_order_idx\` ON \`brandkit_page_typography\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_typography_parent_id_idx\` ON \`brandkit_page_typography\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brandkit_page_photography\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`body\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brandkit_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brandkit_page_photography_order_idx\` ON \`brandkit_page_photography\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_photography_parent_id_idx\` ON \`brandkit_page_photography\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brandkit_page_voice\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`body\` text,
  	\`do_example\` text,
  	\`dont_example\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`brandkit_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(
    sql`CREATE INDEX \`brandkit_page_voice_order_idx\` ON \`brandkit_page_voice\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX \`brandkit_page_voice_parent_id_idx\` ON \`brandkit_page_voice\` (\`_parent_id\`);`,
  )
  await db.run(sql`CREATE TABLE \`brandkit_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`eyebrow\` text,
  	\`heading\` text,
  	\`intro\` text,
  	\`logo_eyebrow\` text,
  	\`logo_heading\` text,
  	\`logo_body\` text,
  	\`logo_min_width\` text,
  	\`palette_heading\` text,
  	\`photo_heading\` text,
  	\`photo_intro\` text,
  	\`voice_heading\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`seo_canonical\` integer DEFAULT true,
  	\`seo_twitter\` integer DEFAULT true,
  	\`seo_noindex\` integer DEFAULT false,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`services_body\`;`)
  await db.run(sql`DROP TABLE \`services_faqs\`;`)
  await db.run(sql`DROP TABLE \`services_shorts_urls\`;`)
  await db.run(sql`DROP TABLE \`services\`;`)
  await db.run(sql`DROP TABLE \`articles_tags\`;`)
  await db.run(sql`DROP TABLE \`articles\`;`)
  await db.run(sql`DROP TABLE \`locations\`;`)
  await db.run(sql`DROP TABLE \`brands\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`site_settings_same_as\`;`)
  await db.run(sql`DROP TABLE \`site_settings_cookie_consent_categories\`;`)
  await db.run(sql`DROP TABLE \`site_settings_main_nav\`;`)
  await db.run(sql`DROP TABLE \`site_settings_ask_ai_providers\`;`)
  await db.run(sql`DROP TABLE \`site_settings_contact_prompt_links\`;`)
  await db.run(sql`DROP TABLE \`site_settings_footer_columns_links\`;`)
  await db.run(sql`DROP TABLE \`site_settings_footer_columns\`;`)
  await db.run(sql`DROP TABLE \`site_settings_legal_links\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`home_page_hero_heading_lines\`;`)
  await db.run(sql`DROP TABLE \`home_page_glanz_pro_features\`;`)
  await db.run(sql`DROP TABLE \`home_page_stats\`;`)
  await db.run(sql`DROP TABLE \`home_page\`;`)
  await db.run(sql`DROP TABLE \`services_page\`;`)
  await db.run(sql`DROP TABLE \`about_page_legacy_body\`;`)
  await db.run(sql`DROP TABLE \`about_page_pillars\`;`)
  await db.run(sql`DROP TABLE \`about_page\`;`)
  await db.run(sql`DROP TABLE \`brands_page_body\`;`)
  await db.run(sql`DROP TABLE \`brands_page\`;`)
  await db.run(sql`DROP TABLE \`locations_page\`;`)
  await db.run(sql`DROP TABLE \`articles_page\`;`)
  await db.run(sql`DROP TABLE \`book_inspection_page_call_lines\`;`)
  await db.run(sql`DROP TABLE \`book_inspection_page\`;`)
  await db.run(sql`DROP TABLE \`whatsapp_page\`;`)
  await db.run(sql`DROP TABLE \`landing_page_stats\`;`)
  await db.run(sql`DROP TABLE \`landing_page_features\`;`)
  await db.run(sql`DROP TABLE \`landing_page_form_labels\`;`)
  await db.run(sql`DROP TABLE \`landing_page_gallery_embeds\`;`)
  await db.run(sql`DROP TABLE \`landing_page_footer_links\`;`)
  await db.run(sql`DROP TABLE \`landing_page\`;`)
  await db.run(sql`DROP TABLE \`privacy_page\`;`)
  await db.run(sql`DROP TABLE \`terms_page\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page_principles\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page_logos\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page_palette\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page_typography\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page_photography\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page_voice\`;`)
  await db.run(sql`DROP TABLE \`brandkit_page\`;`)
}
