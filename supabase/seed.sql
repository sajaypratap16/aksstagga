-- Initial content mirror. Existing local /images paths keep working during the move;
-- upload those images to the private bucket and replace these paths with object keys.
insert into public.categories (slug, name, descriptor, intro, image_path, sort_order, published) values
('womenswear','Womenswear','Couture for every becoming.','Silhouettes that move with you, carrying the poetry of hand embroidery and a distinctly personal point of view.','/images/category-womenswear-ref.webp',1,true),
('menswear','Menswear','Tradition, tailored forward.','Ceremonial dressing with considered structure, precise handwork and a quiet confidence.','/images/category-menswear-ref.webp',2,true),
('family','Family','Together, in your own way.','A thoughtful language of colour and craft for the people who make a moment feel like home.','/images/category-family-ref.webp',3,true),
('weddings','Weddings','For the beginning of forever.','Personal wedding couture for every ceremony, celebration and story around the day.','/images/category-weddings-ref.webp',4,true)
on conflict (slug) do nothing;

insert into public.collections (slug, name, note, category, image_path, sort_order, published) values
('somanjali','Somanjali','A study in celebration','Bridal couture','/images/collection-somanjali-ref.webp',1,true),
('signature','Signature','The house, distilled','House signatures','/images/collection-signature-ref.webp',2,true),
('nitya','Nitya','For every becoming','Festive couture','/images/collection-nitya-ref.webp',3,true),
('traditional','Traditional','Rooted in ritual','Ceremonial menswear','/images/collection-traditional-ref.webp',4,true)
on conflict (slug) do nothing;

insert into public.pieces (slug,name,collection_slug,category_slug,kind,reference_code,image_path,description,sort_order,published) values
('gulabi-lehenga','The Gulabi Lehenga','somanjali','weddings','Bridal lehenga','SO-001','/images/collection-somanjali-ref.webp','A made-to-order bridal lehenga from Somanjali.',1,true),
('noor-embroidered-set','Noor Embroidered Set','signature','womenswear','Couture set','SG-004','/images/collection-signature-ref.webp','A hand-finished couture set from Signature.',2,true),
('nitya-anarkali','Nitya Anarkali','nitya','womenswear','Anarkali','NT-002','/images/collection-nitya-ref.webp','A flowing festive silhouette shaped for you.',3,true),
('ivory-achkan','The Ivory Achkan','traditional','menswear','Achkan','TR-003','/images/collection-traditional-ref.webp','A ceremonial achkan with considered structure.',4,true),
('rani-heritage-lehenga','Rani Heritage Lehenga','somanjali','weddings','Bridal lehenga','SO-006','/images/category-weddings-ref.webp','A richly worked bridal lehenga created to order.',5,true),
('heirloom-edit','The Heirloom Edit','signature','family','Couture ensemble','SG-008','/images/craftsmanship-detail-ref.webp','An ensemble designed to be kept close and passed on.',6,true),
('mehfil-sherwani','The Mehfil Sherwani','traditional','menswear','Embroidered sherwani','TR-009','/images/category-menswear-ref.webp','Ceremonial menswear with artisan embroidery.',7,true),
('saanjh-family-edit','Saanjh Family Edit','nitya','family','Coordinated couture','NT-011','/images/category-family-ref.webp','A coordinated couture edit for the people who make it matter.',8,true)
on conflict (slug) do nothing;

insert into public.journal_entries (slug,title,category,summary,image_path,content,published_at,sort_order,published) values
('mughal-e-azam-the-greatest-love-story','Mughal-E-Azam: The greatest love story','THE COLLECTION STORY','Salim and Anarkali’s first meeting, retold through Banarasi brocade, pure silk, zari and embroidered velvet.','/images/category-weddings-ref.webp','[{"type":"paragraph","text":"A legendary romance enters the atelier through rich textiles, careful handwork and a story carried across generations."},{"type":"heading","text":"A love story, woven by hand."},{"type":"paragraph","text":"Banarasi brocade and pure silk set the foundation; zari catches the light, while embroidered velvet lends the story its depth."}]'::jsonb,now(),1,true),
('the-art-of-the-heirloom','The art of the heirloom','CULTURE & CRAFT','What makes a garment worth keeping? We look to the patient hands, remembered techniques and small decisions that give a piece its life.','/images/press-craft-ref.webp','[]'::jsonb,now(),2,true),
('a-study-in-ceremony','A study in ceremony','FROM THE ATELIER','An inside look at the colours, silhouettes and personal rituals that shaped our latest couture story.','/images/press-editorial-ref.webp','[]'::jsonb,now(),3,true),
('threads-of-the-city','Threads of the city','IN CONVERSATION','A conversation on how Indian handwork continues to find new expression in the lives we lead today.','/images/press-textile-ref.webp','[]'::jsonb,now(),4,true),
('the-evening-unfolds','The evening unfolds','HOUSE JOURNAL','The atelier comes together for an evening celebrating the people, process and possibility behind every collection.','/images/press-runway-ref.webp','[]'::jsonb,now(),5,true)
on conflict (slug) do nothing;

insert into public.homepage_sections (section_key,title,content,image_path,sort_order,published) values
('hero','Homepage hero','{"eyebrow":"Bespoke Indian Couture","title":"Heritage, handcrafted.","statement":"Worn once, remembered forever."}'::jsonb,'/images/hero-couture-ref.webp',1,true),
('craftsmanship','The couture process','{}'::jsonb,'/images/craftsmanship-ref.webp',2,true),
('founder','Our founder’s note','{}'::jsonb,'/images/founder-portrait-ref.webp',3,true),
('journal','Press & journal','{}'::jsonb,'/images/press-editorial-ref.webp',4,true)
on conflict (section_key) do nothing;

insert into public.site_settings (setting_key,value,is_public) values
('house_name','{"value":"AKSSTAGGA"}'::jsonb,true),
('contact_email','{"value":"hello@aksstagga.com"}'::jsonb,true),
('atelier_location','{"value":"New Delhi, India"}'::jsonb,true),
('instagram_handle','{"value":"@aksstagga"}'::jsonb,true)
on conflict (setting_key) do nothing;
