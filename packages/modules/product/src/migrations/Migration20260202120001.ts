import { Migration } from "@medusajs/framework/mikro-orm/migrations"

export class Migration20260202120001 extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      'alter table if exists "product_collection" add column if not exists "operator_id" text null;'
    )
    this.addSql(
      'CREATE INDEX IF NOT EXISTS "IDX_product_collection_operator_id" ON "product_collection" (operator_id) WHERE deleted_at IS NULL;'
    )
  }

  override async down(): Promise<void> {
    this.addSql(
      'alter table if exists "product_collection" drop column if exists "operator_id";'
    )
  }
}
