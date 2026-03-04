-- CreateEnum
CREATE TYPE "user_role" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'MEMBER', 'EXTERNAL');

-- CreateEnum
CREATE TYPE "event_status" AS ENUM ('UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "workshop_status" AS ENUM ('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "idea_category" AS ENUM ('TECH', 'SOCIAL_IMPACT', 'FINTECH', 'HEALTHTECH', 'EDTECH', 'AGRITECH', 'ECOMMERCE', 'OTHER');

-- CreateEnum
CREATE TYPE "idea_stage" AS ENUM ('IDEA', 'PROTOTYPE', 'MVP', 'LAUNCHED');

-- CreateEnum
CREATE TYPE "branch_options" AS ENUM ('AIML', 'MNC', 'CSE', 'IT', 'ECE', 'EE', 'ME', 'CE', 'IIOT', 'PIE', 'VLSI', 'BArch', 'Robotics', 'ESE');

-- CreateEnum
CREATE TYPE "position_options" AS ENUM ('Member', 'President', 'VicePresident', 'Secretary', 'JointSecretary', 'CorporateHead', 'MediaHead', 'TechHead');

-- CreateEnum
CREATE TYPE "cell_dept" AS ENUM ('Corporate', 'Technical', 'Media');

-- CreateEnum
CREATE TYPE "notice_cat" AS ENUM ('General', 'Event', 'Workshop', 'Achievement', 'Urgent');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "roll_number" INTEGER,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "user_role" NOT NULL DEFAULT 'MEMBER',
    "branch" "branch_options",
    "batch" TEXT,
    "position" "position_options",
    "department" "cell_dept"[],
    "joined" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "imageURL" TEXT,
    "linkedIn" TEXT,
    "github" TEXT,
    "instagram" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Notice" (
    "notice_id" TEXT NOT NULL,
    "headline" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "postedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "category" "notice_cat" NOT NULL,
    "user_id" TEXT NOT NULL,
    "link" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "is_pinned" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Notice_pkey" PRIMARY KEY ("notice_id")
);

-- CreateTable
CREATE TABLE "Events" (
    "event_id" TEXT NOT NULL,
    "eventName" TEXT NOT NULL,
    "conductedBy" TEXT NOT NULL,
    "conductedOn" TIMESTAMP(3) NOT NULL,
    "registration_deadline" TIMESTAMP(3) NOT NULL,
    "venue" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "prize" TEXT,
    "imageURL" TEXT,
    "status" "event_status" NOT NULL DEFAULT 'UPCOMING',
    "creator_id" TEXT NOT NULL,
    "min_team_size" INTEGER NOT NULL DEFAULT 1,
    "max_team_size" INTEGER NOT NULL DEFAULT 1,
    "is_team_event" BOOLEAN NOT NULL DEFAULT false,
    "first_prize_id" TEXT,
    "second_prize_id" TEXT,
    "third_prize_id" TEXT,
    "first_prize_name" TEXT,
    "second_prize_name" TEXT,
    "third_prize_name" TEXT,
    "external_registration_link" TEXT,

    CONSTRAINT "Events_pkey" PRIMARY KEY ("event_id")
);

-- CreateTable
CREATE TABLE "Workshop" (
    "workshop_id" TEXT NOT NULL,
    "workshop_name" TEXT NOT NULL,
    "description" TEXT,
    "primary_lead" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "venue" TEXT,
    "status" "workshop_status" NOT NULL DEFAULT 'PENDING',
    "speaker" TEXT,
    "budget" DOUBLE PRECISION,
    "expected_count" INTEGER,
    "doc_link" TEXT,
    "noc_obtained" BOOLEAN NOT NULL DEFAULT false,
    "room_booked" BOOLEAN NOT NULL DEFAULT false,
    "gate_pass_done" BOOLEAN NOT NULL DEFAULT false,
    "refreshments_done" BOOLEAN NOT NULL DEFAULT false,
    "poster_ready" BOOLEAN NOT NULL DEFAULT false,
    "social_media_done" BOOLEAN NOT NULL DEFAULT false,
    "feedback_collected" BOOLEAN NOT NULL DEFAULT false,
    "remarks" TEXT,
    "creator_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Workshop_pkey" PRIMARY KEY ("workshop_id")
);

-- CreateTable
CREATE TABLE "StartupIdea" (
    "idea_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "pitch" TEXT NOT NULL,
    "category" "idea_category" NOT NULL DEFAULT 'OTHER',
    "stage" "idea_stage" NOT NULL DEFAULT 'IDEA',
    "author_id" TEXT NOT NULL,
    "imageURL" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StartupIdea_pkey" PRIMARY KEY ("idea_id")
);

-- CreateTable
CREATE TABLE "IdeaComment" (
    "comment_id" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "idea_id" TEXT NOT NULL,
    "author_id" TEXT NOT NULL,
    "parent_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "IdeaComment_pkey" PRIMARY KEY ("comment_id")
);

-- CreateTable
CREATE TABLE "IdeaUpvote" (
    "id" TEXT NOT NULL,
    "idea_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "IdeaUpvote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Achievement" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT,
    "achiever" TEXT,
    "imageURL" TEXT,
    "date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Achievement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sponsor" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "event" TEXT,
    "link" TEXT,
    "about" TEXT,
    "imageUrl" TEXT,
    "year" INTEGER,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sponsor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Album" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Album_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlbumImages" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "caption" TEXT,
    "albumId" TEXT NOT NULL,

    CONSTRAINT "AlbumImages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ContactMessage" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "replied_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactMessage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KeyValue" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KeyValue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_event_participant" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_event_participant_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_id_key" ON "User"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User_roll_number_key" ON "User"("roll_number");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Events_eventName_key" ON "Events"("eventName");

-- CreateIndex
CREATE UNIQUE INDEX "IdeaUpvote_idea_id_user_id_key" ON "IdeaUpvote"("idea_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Album_name_key" ON "Album"("name");

-- CreateIndex
CREATE UNIQUE INDEX "KeyValue_key_key" ON "KeyValue"("key");

-- CreateIndex
CREATE INDEX "_event_participant_B_index" ON "_event_participant"("B");

-- AddForeignKey
ALTER TABLE "Notice" ADD CONSTRAINT "Notice_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Events" ADD CONSTRAINT "Events_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Events" ADD CONSTRAINT "Events_first_prize_id_fkey" FOREIGN KEY ("first_prize_id") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Events" ADD CONSTRAINT "Events_second_prize_id_fkey" FOREIGN KEY ("second_prize_id") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Events" ADD CONSTRAINT "Events_third_prize_id_fkey" FOREIGN KEY ("third_prize_id") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Workshop" ADD CONSTRAINT "Workshop_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StartupIdea" ADD CONSTRAINT "StartupIdea_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IdeaComment" ADD CONSTRAINT "IdeaComment_idea_id_fkey" FOREIGN KEY ("idea_id") REFERENCES "StartupIdea"("idea_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IdeaComment" ADD CONSTRAINT "IdeaComment_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IdeaComment" ADD CONSTRAINT "IdeaComment_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "IdeaComment"("comment_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IdeaUpvote" ADD CONSTRAINT "IdeaUpvote_idea_id_fkey" FOREIGN KEY ("idea_id") REFERENCES "StartupIdea"("idea_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IdeaUpvote" ADD CONSTRAINT "IdeaUpvote_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AlbumImages" ADD CONSTRAINT "AlbumImages_albumId_fkey" FOREIGN KEY ("albumId") REFERENCES "Album"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_event_participant" ADD CONSTRAINT "_event_participant_A_fkey" FOREIGN KEY ("A") REFERENCES "Events"("event_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_event_participant" ADD CONSTRAINT "_event_participant_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
