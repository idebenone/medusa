import { Migration } from "@medusajs/framework/mikro-orm/migrations"

export class Migration20260202120000 extends Migration {
  async up(): Promise<void> {
    this.addSql(
      'create table if not exists "operator" ("id" text not null, "first_name" text null, "last_name" text null, "email" text not null, "avatar_url" text null, "metadata" jsonb null, "age" integer null, "phone" text null, "socials" jsonb null, "gender" text null, "dob" timestamptz null, "location" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "operator_pkey" primary key ("id"));'
    )

    this.addSql(
      'CREATE UNIQUE INDEX IF NOT EXISTS "IDX_operator_email_unique" ON "operator" (email) WHERE deleted_at IS NULL;'
    )
    this.addSql(
      'CREATE INDEX IF NOT EXISTS "IDX_operator_deleted_at" ON "operator" (deleted_at) WHERE deleted_at IS NOT NULL;'
    )
  }

  async down(): Promise<void> {
    this.addSql('drop table if exists "operator" cascade;')
  }
}
