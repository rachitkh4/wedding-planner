-- CreateTable
CREATE TABLE "InvitationRsvp" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "attending" BOOLEAN NOT NULL,
    "partySize" INTEGER NOT NULL DEFAULT 1,
    "otherNames" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InvitationRsvp_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "InvitationRsvp_phone_key" ON "InvitationRsvp"("phone");

-- CreateIndex
CREATE INDEX "InvitationRsvp_createdAt_idx" ON "InvitationRsvp"("createdAt");
