-- CreateTable
CREATE TABLE "SpeakerAndProfiles" (
    "id" TEXT NOT NULL,
    "EventId" TEXT NOT NULL,
    "Edition" TEXT NOT NULL,
    "imageURL" TEXT NOT NULL,
    "SpeakerName" TEXT NOT NULL,
    "Qualification" TEXT NOT NULL,
    "Biography" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SpeakerAndProfiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SpeakerAndProfiles_Edition_key" ON "SpeakerAndProfiles"("Edition");

-- AddForeignKey
ALTER TABLE "SpeakerAndProfiles" ADD CONSTRAINT "SpeakerAndProfiles_EventId_fkey" FOREIGN KEY ("EventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
