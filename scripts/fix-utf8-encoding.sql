-- UTF-8 Encoding Fix Script for Sails.js Application
-- This script fixes charset and collation issues for proper accented character support
-- Run this script on your MySQL database to resolve UTF-8 encoding issues

-- 1. Update database charset and collation
ALTER DATABASE legalofe_sails CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. Update all tables to use utf8mb4 charset and unicode collation
-- This will fix the charset issues for all VARCHAR fields

-- User table (most critical for accented names)
ALTER TABLE `user` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Player table (for player names with accents)
ALTER TABLE `player` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Team table (for team names with accents)
ALTER TABLE `team` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Album table
ALTER TABLE `album` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Classifica table
ALTER TABLE `classifica` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- FantaGiornata table
ALTER TABLE `fantagiornata` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- FantaIncontro table
ALTER TABLE `fantaincontro` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Formazione table
ALTER TABLE `formazione` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Incontro table
ALTER TABLE `incontro` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Lega table
ALTER TABLE `lega` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Scores table
ALTER TABLE `scores` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- TopFlop table
ALTER TABLE `topflop` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Junction tables
ALTER TABLE `formazione_players__player_standings` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 3. Verify the changes
-- Check database charset
SELECT DEFAULT_CHARACTER_SET_NAME, DEFAULT_COLLATION_NAME 
FROM information_schema.SCHEMATA 
WHERE SCHEMA_NAME = 'legalofe_sails';

-- Check table charsets
SELECT TABLE_NAME, TABLE_COLLATION 
FROM information_schema.TABLES 
WHERE TABLE_SCHEMA = 'legalofe_sails' 
AND TABLE_TYPE = 'BASE TABLE';

-- 4. Test with sample data containing accented characters
-- Uncomment the following lines to test the fix:

-- INSERT INTO `user` (`fullName`, `emailAddress`) VALUES ('José María', 'jose.maria@example.com');
-- INSERT INTO `user` (`fullName`, `emailAddress`) VALUES ('François', 'francois@example.com');
-- INSERT INTO `user` (`fullName`, `emailAddress`) VALUES ('Müller', 'muller@example.com');

-- SELECT * FROM `user` WHERE `fullName` LIKE '%é%' OR `fullName` LIKE '%ü%' OR `fullName` LIKE '%ñ%';
