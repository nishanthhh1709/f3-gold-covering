-- F3 Gold Covering — Seed All 13 Storefront Products into Supabase
-- Optional: paste into Supabase SQL Editor -> Run, OR click "Load Starter Catalog" inside #admin!

insert into public.products
  (id, title, category, price, mrp, stock, badge, is_new_arrival, image, default_tone, rating, reviews, description)
values
  ('f3-antique-jhumka', 'Antique Pearl-Drop Jhumka', 'Earrings', 699, 999, 18, 'Bestseller', false, './assets/prod-antique-jhumka.jpg', 'antique', 4.9, 162, 'Gracefully proportioned temple bell jhumkas finished in warm antique gold covering with champagne pearl clusters.'),
  ('f3-coin-jhumka', 'Temple Coin-Drop Hoop Jhumka', 'Earrings', 839, 1199, 14, 'NEW', true, './assets/prod-coin-jhumka.jpg', 'yellow', 4.7, 73, 'Festive fusion of sculpted stone-studded hoops and dome jhumkas with swaying gold coin hangings.'),
  ('f3-kemp-nath', 'Bridal Kemp Pearl Nath', 'Nose Ring', 449, 649, 12, 'NEW', true, './assets/prod-nose-nath.jpg', 'yellow', 4.9, 58, 'Heirloom South Indian bridal nath featuring ruby Kemp stone petals and multi-pearl side chain.'),
  ('f3-floral-nose-pin', 'Lotus Floral Gold Nose Ring', 'Nose Ring', 299, 429, 25, 'Daily Wear', false, './assets/prod-nose-pin.jpg', 'yellow', 4.8, 41, 'Hinged 22K-look gold covering nose hoop carved with lotus-petal motifs and petite solitaire sparkle.'),
  ('f3-medallion-cuff', 'Imperial Medallion Chain Bracelet', 'Bracelet', 1119, 1599, 9, 'NEW', true, './assets/prod-medallion-cuff.jpg', 'yellow', 4.8, 61, 'Sleek dual-strand gold covering mesh bracelet anchored by an embossed royal medallion centerpiece.'),
  ('f3-rosette-bracelet', 'Heritage Rosette Tennis Bracelet', 'Bracelet', 979, 1399, 3, 'NEW', true, './assets/prod-rosette-bracelet.jpg', 'rose', 4.9, 47, 'Delicate linked gold rosettes hand-set with radiant clear CZ stones and polished toggle clasp.'),
  ('f3-ruby-kada', 'Nakshi Ruby Filigree Kada Bangle', 'Bangles', 1329, 1899, 8, 'Signature', false, './assets/prod-ruby-kada.jpg', 'antique', 5.0, 114, 'Meticulously pierced botanical nakshi work accented with vivid teardrop ruby stones and hinged clasp.'),
  ('f3-temple-valaiyal', 'Carved Temple Gold Bangles Pair', 'Bangles', 1539, 2199, 6, 'NEW', true, './assets/prod-temple-bangles.jpg', 'antique', 4.9, 82, 'Matched pair of broad South Indian valaiyal bangles sculpted with deep lotus vines and rava bead edges.'),
  ('f3-lakshmi-tikka', 'Antique Lakshmi Peacock Maang Tikka', 'Tikkas', 629, 899, 5, 'NEW', true, './assets/prod-tikka-lakshmi.jpg', 'antique', 4.9, 66, 'Temple-carved Lakshmi centerpiece flanked by twin peacocks, ruby Kemp accents, and pearl drops.'),
  ('f3-kundan-tikka', 'Royal Kundan Pearl Chand Tikka', 'Tikkas', 769, 1099, 11, 'Bridal', false, './assets/prod-tikka-kundan.jpg', 'yellow', 4.8, 54, 'Crescent chandbali maang tikka set with uncut white kundan stones and soft ivory seed pearls.'),
  ('f3-bridal-choker-set', 'Royal Bridal Choker & Jhumka Set', 'Necklace', 2799, 3999, 4, 'Bridal', false, './assets/prod-bridal-set.jpg', 'yellow', 4.9, 128, 'Regal South Indian bridal ensemble with filigree scrollwork, blush-pearl drops, earrings, and maang tikka.'),
  ('f3-kundan-choker', 'Maharani Pearl Kundan Choker', 'Necklace', 1959, 2799, 7, 'Classic', false, './assets/prod-kundan-choker.jpg', 'antique', 4.8, 94, 'Woven matte-gold collar framing a luminous ruby-centered kundan pendant with hand-strung pearls.'),
  ('f3-filigree-necklace', 'Kanchana Mandala Filigree Necklace', 'Necklace', 899, 1299, 15, 'Minimal Luxe', false, './assets/prod-filigree-chain.jpg', 'rose', 4.8, 52, 'Sacred geometric temple mandala filigree pendant necklace for festive gifting and layering.')
on conflict (id) do nothing;
