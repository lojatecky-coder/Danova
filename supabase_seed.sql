-- This script provides sample data for the tables defined in supabase_setup.sql.
-- You can run this in the Supabase SQL Editor.
-- REPLACE THE UUID BELOW WITH YOUR OWN USER ID (from Authentication > Users)

DO $$
DECLARE
    target_user_id_text TEXT := 'ea121747-d02f-4c16-9f8f-e8e5ac6a6222'; -- <--- Actual ID from user
    target_user_id UUID;
    thread_id1 UUID;
    thread_id2 UUID;
BEGIN
    -- Check if a user ID was provided
    IF target_user_id_text = 'YOUR_USER_ID' OR target_user_id_text = '' THEN
        RAISE NOTICE '⚠️ PLEASE REPLACE YOUR_USER_ID with a real UUID from your Supabase Project (Authentication > Users).';
        RETURN;
    END IF;

    -- Try to cast to UUID
    BEGIN
        target_user_id := target_user_id_text::UUID;
    EXCEPTION WHEN others THEN
        RAISE NOTICE '❌ The ID provided (%) is not a valid UUID format.', target_user_id_text;
        RETURN;
    END;

    -- Clear existing data for this user to avoid conflicts while testing
    DELETE FROM outreach_variations WHERE user_id = target_user_id;
    DELETE FROM leads WHERE user_id = target_user_id;
    DELETE FROM threads WHERE user_id = target_user_id;

    -- 1. Seed Leads
    INSERT INTO leads (name, email, role, company, score, intent, maturity, region, sector, linkedin, user_id, image_url)
    VALUES 
    ('Satya Nadella', 'satya@microsoft.com', 'CEO', 'Microsoft', 98, 'High', 3, 'North America', 'Technology', 'linkedin.com/in/satyanadella', target_user_id, 'https://picsum.photos/seed/satya/200'),
    ('Sundar Pichai', 'sundar@google.com', 'CEO', 'Google', 95, 'Medium', 2, 'North America', 'Technology', 'linkedin.com/in/sundarpichai', target_user_id, 'https://picsum.photos/seed/sundar/200'),
    ('Tim Cook', 'tcook@apple.com', 'CEO', 'Apple', 92, 'High', 3, 'North America', 'Electronics', 'linkedin.com/in/timcook', target_user_id, 'https://picsum.photos/seed/tim/200'),
    ('Julian Casablancas', 'julian@thestrokes.com', 'EP', 'Cult Records', 88, 'Low', 1, 'North America', 'Music', 'linkedin.com/in/julian-casablancas', target_user_id, 'https://picsum.photos/seed/julian/200');

    -- 2. Seed Outreach Variations
    INSERT INTO outreach_variations (variation_type, subject, body, user_id)
    VALUES 
    ('A', 'Resonance strategy for [Company]', 'Hello [Name],\n\nI was looking into [Company] and noticed a pattern in your growth vectors. We have a framework that could amplify your resonance.', target_user_id),
    ('B', '[Name] // Scaling [Company] Metadata', 'Hi [Name],\n\nYour recent moves at [Company] suggest a shift in intent. Have you considered how collective intelligence could optimize this transition?', target_user_id);

    -- 3. Seed Threads & Messages
    INSERT INTO threads (name, company, role, intent, user_id)
    VALUES ('Satya Nadella', 'Microsoft', 'CEO', 'High', target_user_id)
    RETURNING id INTO thread_id1;

    INSERT INTO messages (thread_id, sender, text)
    VALUES 
    (thread_id1, 'Satya Nadella', 'The resonance mapping you sent over... it is quite striking.'),
    (thread_id1, 'Me', 'Glad you found it valuable, Satya. It is just the tip of the iceberg.');

    INSERT INTO threads (name, company, role, intent, user_id)
    VALUES ('Julian Casablancas', 'Cult Records', 'EP', 'Low', target_user_id)
    RETURNING id INTO thread_id2;

    INSERT INTO messages (thread_id, sender, text)
    VALUES 
    (thread_id2, 'Julian Casablancas', 'Does this help with the verse melodies?'),
    (thread_id2, 'Me', 'Indirectly, Julian. It optimizes your creative pipeline.');

    RAISE NOTICE '✅ Seed data successfully inserted for user: %', target_user_id;

END $$;
