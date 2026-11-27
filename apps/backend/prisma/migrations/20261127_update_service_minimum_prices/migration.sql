-- November 2026 price list. agreedPrice is each service's minimum ("and above");
-- facilities may charge more but not less.

-- HPV vaccination is split: girls 9–14 are free, adults pay from N20,000.
UPDATE "ScreeningType"
SET name = 'HPV Adult Vaccination', "agreedPrice" = 20000
WHERE id = '22222222-2222-2222-2222-222222222227';

INSERT INTO "ScreeningType" (id, name, description, "screeningTypeCategoryId", active, "agreedPrice")
SELECT '22222222-2222-2222-2222-222222222228',
       'HPV Girl Vaccination (9-14 years)',
       'Free HPV vaccination for girls aged 9 to 14.',
       "screeningTypeCategoryId", true, 0
FROM "ScreeningType"
WHERE id = '22222222-2222-2222-2222-222222222227'
ON CONFLICT (id) DO NOTHING;

UPDATE "ScreeningType" SET "agreedPrice" = 6000  WHERE id = '55555555-5555-5555-5555-555555555551'; -- Hepatitis B Vaccination
UPDATE "ScreeningType" SET "agreedPrice" = 15000 WHERE id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'; -- Breast Cancer Screening
UPDATE "ScreeningType" SET "agreedPrice" = 10000 WHERE id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'; -- Cervical Cancer Screening
UPDATE "ScreeningType" SET "agreedPrice" = 10000 WHERE id = '55555555-5555-5555-5555-555555555552'; -- Cancer Treatment Consultation
UPDATE "ScreeningType" SET "agreedPrice" = 20000 WHERE id = '55555555-5555-5555-5555-555555555553'; -- Chemotherapy Treatment

-- Facility prices below the new minimum are raised to it.
UPDATE "ServiceCenterScreeningType" x
SET amount = st."agreedPrice"
FROM "ScreeningType" st
WHERE st.id = x."screeningTypeId"
  AND st.id IN (
    '22222222-2222-2222-2222-222222222227',
    '55555555-5555-5555-5555-555555555551',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    '55555555-5555-5555-5555-555555555552',
    '55555555-5555-5555-5555-555555555553'
  )
  AND x.amount < st."agreedPrice";
