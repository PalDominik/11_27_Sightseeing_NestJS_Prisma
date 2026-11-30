-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Gép: localhost:3306
-- Létrehozás ideje: 2026. Nov 30. 13:29
-- Kiszolgáló verziója: 8.4.3
-- PHP verzió: 8.3.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `sightseeing`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `poi`
--

CREATE TABLE `poi` (
  `id` int NOT NULL,
  `name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `typeId` int NOT NULL,
  `latitude` int NOT NULL,
  `longitude` double NOT NULL,
  `townid` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- A tábla adatainak kiíratása `poi`
--

INSERT INTO `poi` (`id`, `name`, `typeId`, `latitude`, `longitude`, `townid`) VALUES
(1, 'Wecsés, Gyál békeszobor', 3, 12, 19, 3),
(2, 'Marika néni háza', 6, 15, 15, 1),
(3, 'Szabadság ellenes szobor', 3, 18, 11, 4),
(4, 'OTP Bank', 1, 40, 38, 2),
(5, 'Herémi pattak', 2, 12, 19, 4),
(6, 'Kicsi kis telóbolt', 5, 25, 24.99, 1),
(7, 'Pogácsa bolt(nem,nem pékség)', 5, 18, 17.5, 3),
(8, 'Erdő', 4, 12, 17.5, 4),
(9, 'Iskola', 6, 15, 19, 3),
(10, 'teszt szobor', 3, 25, 20, 5);

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `poitype`
--

CREATE TABLE `poitype` (
  `id` int NOT NULL,
  `type` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- A tábla adatainak kiíratása `poitype`
--

INSERT INTO `poitype` (`id`, `type`) VALUES
(1, 'bank'),
(2, 'natural wonder'),
(3, 'man build wonder'),
(4, 'national park'),
(5, 'shops'),
(6, 'getto'),
(7, 'Salamon verő hely');

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `town`
--

CREATE TABLE `town` (
  `id` int NOT NULL,
  `name` varchar(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `population` int NOT NULL,
  `area` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- A tábla adatainak kiíratása `town`
--

INSERT INTO `town` (`id`, `name`, `population`, `area`) VALUES
(1, 'Kiskunhallas', 10000, 6000),
(2, 'Rákpattak vagy mi', 7800, 7400),
(3, 'Wecsés', 480000, 12000),
(4, 'Herém', 5, 180),
(5, 'Teszt', 2600, 1150);

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `poi`
--
ALTER TABLE `poi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Poi_typeId_fkey` (`typeId`),
  ADD KEY `Poi_townid_fkey` (`townid`);

--
-- A tábla indexei `poitype`
--
ALTER TABLE `poitype`
  ADD PRIMARY KEY (`id`);

--
-- A tábla indexei `town`
--
ALTER TABLE `town`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `poi`
--
ALTER TABLE `poi`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT a táblához `poitype`
--
ALTER TABLE `poitype`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT a táblához `town`
--
ALTER TABLE `town`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Megkötések a kiírt táblákhoz
--

--
-- Megkötések a táblához `poi`
--
ALTER TABLE `poi`
  ADD CONSTRAINT `Poi_townid_fkey` FOREIGN KEY (`townid`) REFERENCES `town` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `Poi_typeId_fkey` FOREIGN KEY (`typeId`) REFERENCES `poitype` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
