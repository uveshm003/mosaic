import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_profiles_root_hero_badges_tone" AS ENUM('live', 'plain');
  CREATE TYPE "public"."enum_profiles_root_hero_badges_icon" AS ENUM('briefcase', 'code', 'compass', 'pin', 'phone', 'sparkles');
  CREATE TYPE "public"."enum_profiles_flutter_hero_badges_tone" AS ENUM('live', 'plain');
  CREATE TYPE "public"."enum_profiles_flutter_hero_badges_icon" AS ENUM('briefcase', 'code', 'compass', 'pin', 'phone', 'sparkles');
  CREATE TYPE "public"."enum_profiles_product_hero_badges_tone" AS ENUM('live', 'plain');
  CREATE TYPE "public"."enum_profiles_product_hero_badges_icon" AS ENUM('briefcase', 'code', 'compass', 'pin', 'phone', 'sparkles');
  CREATE TYPE "public"."enum_profiles_freelance_hero_badges_tone" AS ENUM('live', 'plain');
  CREATE TYPE "public"."enum_profiles_freelance_hero_badges_icon" AS ENUM('briefcase', 'code', 'compass', 'pin', 'phone', 'sparkles');
  CREATE TYPE "public"."enum_profiles_fullstack_hero_badges_tone" AS ENUM('live', 'plain');
  CREATE TYPE "public"."enum_profiles_fullstack_hero_badges_icon" AS ENUM('briefcase', 'code', 'compass', 'pin', 'phone', 'sparkles');
  CREATE TABLE "profiles_root_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"tone" "enum_profiles_root_hero_badges_tone" DEFAULT 'plain' NOT NULL,
  	"icon" "enum_profiles_root_hero_badges_icon"
  );
  
  CREATE TABLE "profiles_flutter_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"tone" "enum_profiles_flutter_hero_badges_tone" DEFAULT 'plain' NOT NULL,
  	"icon" "enum_profiles_flutter_hero_badges_icon"
  );
  
  CREATE TABLE "profiles_product_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"tone" "enum_profiles_product_hero_badges_tone" DEFAULT 'plain' NOT NULL,
  	"icon" "enum_profiles_product_hero_badges_icon"
  );
  
  CREATE TABLE "profiles_freelance_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"tone" "enum_profiles_freelance_hero_badges_tone" DEFAULT 'plain' NOT NULL,
  	"icon" "enum_profiles_freelance_hero_badges_icon"
  );
  
  CREATE TABLE "profiles_fullstack_hero_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"tone" "enum_profiles_fullstack_hero_badges_tone" DEFAULT 'plain' NOT NULL,
  	"icon" "enum_profiles_fullstack_hero_badges_icon"
  );
  
  ALTER TABLE "person" ADD COLUMN "avatar_id" integer;
  ALTER TABLE "_person_v" ADD COLUMN "version_avatar_id" integer;
  ALTER TABLE "profiles" ADD COLUMN "root_hero_status" varchar;
  ALTER TABLE "profiles" ADD COLUMN "root_hero_headline" varchar;
  ALTER TABLE "profiles" ADD COLUMN "root_hero_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "root_hero_talk_title" varchar;
  ALTER TABLE "profiles" ADD COLUMN "root_hero_talk_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "flutter_hero_status" varchar;
  ALTER TABLE "profiles" ADD COLUMN "flutter_hero_headline" varchar;
  ALTER TABLE "profiles" ADD COLUMN "flutter_hero_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "flutter_hero_talk_title" varchar;
  ALTER TABLE "profiles" ADD COLUMN "flutter_hero_talk_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "product_hero_status" varchar;
  ALTER TABLE "profiles" ADD COLUMN "product_hero_headline" varchar;
  ALTER TABLE "profiles" ADD COLUMN "product_hero_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "product_hero_talk_title" varchar;
  ALTER TABLE "profiles" ADD COLUMN "product_hero_talk_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "freelance_hero_status" varchar;
  ALTER TABLE "profiles" ADD COLUMN "freelance_hero_headline" varchar;
  ALTER TABLE "profiles" ADD COLUMN "freelance_hero_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "freelance_hero_talk_title" varchar;
  ALTER TABLE "profiles" ADD COLUMN "freelance_hero_talk_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "fullstack_hero_status" varchar;
  ALTER TABLE "profiles" ADD COLUMN "fullstack_hero_headline" varchar;
  ALTER TABLE "profiles" ADD COLUMN "fullstack_hero_text" varchar;
  ALTER TABLE "profiles" ADD COLUMN "fullstack_hero_talk_title" varchar;
  ALTER TABLE "profiles" ADD COLUMN "fullstack_hero_talk_text" varchar;
  ALTER TABLE "profiles_root_hero_badges" ADD CONSTRAINT "profiles_root_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profiles_flutter_hero_badges" ADD CONSTRAINT "profiles_flutter_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profiles_product_hero_badges" ADD CONSTRAINT "profiles_product_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profiles_freelance_hero_badges" ADD CONSTRAINT "profiles_freelance_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profiles_fullstack_hero_badges" ADD CONSTRAINT "profiles_fullstack_hero_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "profiles_root_hero_badges_order_idx" ON "profiles_root_hero_badges" USING btree ("_order");
  CREATE INDEX "profiles_root_hero_badges_parent_id_idx" ON "profiles_root_hero_badges" USING btree ("_parent_id");
  CREATE INDEX "profiles_flutter_hero_badges_order_idx" ON "profiles_flutter_hero_badges" USING btree ("_order");
  CREATE INDEX "profiles_flutter_hero_badges_parent_id_idx" ON "profiles_flutter_hero_badges" USING btree ("_parent_id");
  CREATE INDEX "profiles_product_hero_badges_order_idx" ON "profiles_product_hero_badges" USING btree ("_order");
  CREATE INDEX "profiles_product_hero_badges_parent_id_idx" ON "profiles_product_hero_badges" USING btree ("_parent_id");
  CREATE INDEX "profiles_freelance_hero_badges_order_idx" ON "profiles_freelance_hero_badges" USING btree ("_order");
  CREATE INDEX "profiles_freelance_hero_badges_parent_id_idx" ON "profiles_freelance_hero_badges" USING btree ("_parent_id");
  CREATE INDEX "profiles_fullstack_hero_badges_order_idx" ON "profiles_fullstack_hero_badges" USING btree ("_order");
  CREATE INDEX "profiles_fullstack_hero_badges_parent_id_idx" ON "profiles_fullstack_hero_badges" USING btree ("_parent_id");
  ALTER TABLE "person" ADD CONSTRAINT "person_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_person_v" ADD CONSTRAINT "_person_v_version_avatar_id_media_id_fk" FOREIGN KEY ("version_avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "person_avatar_idx" ON "person" USING btree ("avatar_id");
  CREATE INDEX "_person_v_version_version_avatar_idx" ON "_person_v" USING btree ("version_avatar_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "profiles_root_hero_badges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profiles_flutter_hero_badges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profiles_product_hero_badges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profiles_freelance_hero_badges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profiles_fullstack_hero_badges" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "profiles_root_hero_badges" CASCADE;
  DROP TABLE "profiles_flutter_hero_badges" CASCADE;
  DROP TABLE "profiles_product_hero_badges" CASCADE;
  DROP TABLE "profiles_freelance_hero_badges" CASCADE;
  DROP TABLE "profiles_fullstack_hero_badges" CASCADE;
  ALTER TABLE "person" DROP CONSTRAINT "person_avatar_id_media_id_fk";
  
  ALTER TABLE "_person_v" DROP CONSTRAINT "_person_v_version_avatar_id_media_id_fk";
  
  DROP INDEX "person_avatar_idx";
  DROP INDEX "_person_v_version_version_avatar_idx";
  ALTER TABLE "person" DROP COLUMN "avatar_id";
  ALTER TABLE "_person_v" DROP COLUMN "version_avatar_id";
  ALTER TABLE "profiles" DROP COLUMN "root_hero_status";
  ALTER TABLE "profiles" DROP COLUMN "root_hero_headline";
  ALTER TABLE "profiles" DROP COLUMN "root_hero_text";
  ALTER TABLE "profiles" DROP COLUMN "root_hero_talk_title";
  ALTER TABLE "profiles" DROP COLUMN "root_hero_talk_text";
  ALTER TABLE "profiles" DROP COLUMN "flutter_hero_status";
  ALTER TABLE "profiles" DROP COLUMN "flutter_hero_headline";
  ALTER TABLE "profiles" DROP COLUMN "flutter_hero_text";
  ALTER TABLE "profiles" DROP COLUMN "flutter_hero_talk_title";
  ALTER TABLE "profiles" DROP COLUMN "flutter_hero_talk_text";
  ALTER TABLE "profiles" DROP COLUMN "product_hero_status";
  ALTER TABLE "profiles" DROP COLUMN "product_hero_headline";
  ALTER TABLE "profiles" DROP COLUMN "product_hero_text";
  ALTER TABLE "profiles" DROP COLUMN "product_hero_talk_title";
  ALTER TABLE "profiles" DROP COLUMN "product_hero_talk_text";
  ALTER TABLE "profiles" DROP COLUMN "freelance_hero_status";
  ALTER TABLE "profiles" DROP COLUMN "freelance_hero_headline";
  ALTER TABLE "profiles" DROP COLUMN "freelance_hero_text";
  ALTER TABLE "profiles" DROP COLUMN "freelance_hero_talk_title";
  ALTER TABLE "profiles" DROP COLUMN "freelance_hero_talk_text";
  ALTER TABLE "profiles" DROP COLUMN "fullstack_hero_status";
  ALTER TABLE "profiles" DROP COLUMN "fullstack_hero_headline";
  ALTER TABLE "profiles" DROP COLUMN "fullstack_hero_text";
  ALTER TABLE "profiles" DROP COLUMN "fullstack_hero_talk_title";
  ALTER TABLE "profiles" DROP COLUMN "fullstack_hero_talk_text";
  DROP TYPE "public"."enum_profiles_root_hero_badges_tone";
  DROP TYPE "public"."enum_profiles_root_hero_badges_icon";
  DROP TYPE "public"."enum_profiles_flutter_hero_badges_tone";
  DROP TYPE "public"."enum_profiles_flutter_hero_badges_icon";
  DROP TYPE "public"."enum_profiles_product_hero_badges_tone";
  DROP TYPE "public"."enum_profiles_product_hero_badges_icon";
  DROP TYPE "public"."enum_profiles_freelance_hero_badges_tone";
  DROP TYPE "public"."enum_profiles_freelance_hero_badges_icon";
  DROP TYPE "public"."enum_profiles_fullstack_hero_badges_tone";
  DROP TYPE "public"."enum_profiles_fullstack_hero_badges_icon";`)
}
