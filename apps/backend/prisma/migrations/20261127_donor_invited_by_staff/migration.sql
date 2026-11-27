-- Facility staff can invite donors/sponsors with their /sponsor/<code> link;
-- record which staff member brought each donor.
ALTER TABLE "DonorProfile"
  ADD COLUMN IF NOT EXISTS "invitedByStaffId" uuid REFERENCES "CenterStaff"(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS "DonorProfile_invitedByStaffId_idx" ON "DonorProfile" ("invitedByStaffId");
