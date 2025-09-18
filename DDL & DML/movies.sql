-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 18, 2025 at 02:59 PM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 7.4.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `movieapp`
--

-- --------------------------------------------------------

--
-- Table structure for table `movies`
--

CREATE TABLE `movies` (
  `id` int(11) NOT NULL,
  `imdb_id` varchar(20) NOT NULL,
  `title` varchar(255) NOT NULL,
  `year` varchar(10) DEFAULT NULL,
  `type` varchar(20) DEFAULT NULL,
  `poster_url` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `movies`
--

INSERT INTO `movies` (`id`, `imdb_id`, `title`, `year`, `type`, `poster_url`) VALUES
(4, 'tt14888860', 'Demon Slayer: Kimetsu no Yaiba - Sibling\'s Bond', '2019', 'movie', 'https://m.media-amazon.com/images/M/MV5BMTQ0NDc4MWEtOTRjMC00YjBiLWE3ODQtYzlkM2IwNjlmMzQ1XkEyXkFqcGc@._V1_SX300.jpg'),
(5, 'tt14888880', 'Becoming Bond (2017)', '2019', 'movie', 'https://m.media-amazon.com/images/M/MV5BMTQ0NDc4MWEtOTRjMC00YjBiLWE3ODQtYzlkM2IwNjlmMzQ1XkEyXkFqcGc@._V1_SX300.jpg');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `movies`
--
ALTER TABLE `movies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `imdb_id` (`imdb_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `movies`
--
ALTER TABLE `movies`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
