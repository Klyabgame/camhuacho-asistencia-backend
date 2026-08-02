-- ==============================================================================
-- SCRIPT DE INICIALIZACIÓN DE BASE DE DATOS MYSQL
-- PROYECTO: Sistema de Asistencia CAM Huacho - EsSalud
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS `cam_huacho_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `cam_huacho_db`;

-- ------------------------------------------------------------------------------
-- 1. Tabla de Beneficiarios / Padrón CAM Huacho
-- ------------------------------------------------------------------------------
DROP TABLE IF EXISTS `attendances`;
DROP TABLE IF EXISTS `beneficiaries`;
DROP TABLE IF EXISTS `activities`;

CREATE TABLE `beneficiaries` (
  `dni` VARCHAR(8) NOT NULL,
  `first_names` VARCHAR(100) NOT NULL,
  `last_names` VARCHAR(100) NOT NULL,
  `full_name` VARCHAR(220) NOT NULL,
  `age` INT NOT NULL DEFAULT 0,
  `gender` ENUM('M', 'F') NOT NULL DEFAULT 'F',
  `phone` VARCHAR(20) NULL,
  `registration_source` ENUM('DATABASE', 'LOCAL') NOT NULL DEFAULT 'DATABASE',
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`dni`),
  INDEX `idx_beneficiaries_full_name` (`full_name`),
  INDEX `idx_beneficiaries_last_first` (`last_names`, `first_names`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 2. Tabla de Actividades (Cursos, Talleres y Eventos)
-- ------------------------------------------------------------------------------
CREATE TABLE `activities` (
  `id` VARCHAR(50) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `category` ENUM('COURSE', 'EVENT') NOT NULL,
  `description` TEXT NOT NULL,
  `icon_name` VARCHAR(50) NOT NULL DEFAULT 'heart-pulse',
  `schedule_or_location` VARCHAR(150) NOT NULL DEFAULT 'CAM Huacho',
  `is_custom` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  INDEX `idx_activities_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 3. Tabla de Asistencias Registradas
-- ------------------------------------------------------------------------------
CREATE TABLE `attendances` (
  `id` VARCHAR(50) NOT NULL,
  `beneficiary_dni` VARCHAR(8) NOT NULL,
  `activity_id` VARCHAR(50) NOT NULL,
  `activity_category` ENUM('COURSE', 'EVENT') NOT NULL,
  `activity_name` VARCHAR(150) NOT NULL,
  `registered_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `storage_mode` ENUM('LOCAL', 'DATABASE') NOT NULL DEFAULT 'DATABASE',
  `notes` TEXT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  INDEX `idx_attendances_activity` (`activity_id`),
  INDEX `idx_attendances_beneficiary` (`beneficiary_dni`),
  INDEX `idx_attendances_date` (`registered_at`),
  CONSTRAINT `fk_attendances_beneficiary` FOREIGN KEY (`beneficiary_dni`) REFERENCES `beneficiaries` (`dni`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_attendances_activity` FOREIGN KEY (`activity_id`) REFERENCES `activities` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------------------------
-- 4. Inserción de Datos Iniciales (Catálogo de Cursos & Asegurados CAM Huacho)
-- ------------------------------------------------------------------------------

INSERT INTO `activities` (`id`, `name`, `category`, `description`, `icon_name`, `schedule_or_location`, `is_custom`) VALUES
('course-taichi', 'Taller de Taichi y Gimnasia Suave', 'COURSE', 'Ejercicio de bajo impacto para equilibrio, respiración y movilidad articular.', 'heart-pulse', 'Lunes y Miércoles 08:30 AM - Patio Central CAM', 0),
('course-computacion', 'Computación e Inclusión Digital', 'COURSE', 'Uso de smartphone, internet, trámites digitales y redes sociales seguras.', 'monitor', 'Martes y Jueves 10:00 AM - Aula de Cómputo', 0),
('course-manualidades', 'Manualidades y Artesanías', 'COURSE', 'Trabajos en bordado, pintura en tela y confección decorativa.', 'palette', 'Miércoles y Viernes 03:00 PM - Taller de Manualidades', 0),
('course-memoria', 'Taller de Memoria y Estimulación Cognitiva', 'COURSE', 'Ejercicios cerebrales, juegos mentales y dinamización de memoria activa.', 'brain', 'Lunes y Jueves 11:00 AM - Aula 2', 0),
('course-danza', 'Danzas Folklóricas y Marineras', 'COURSE', 'Ritmo, expresión corporal y folklore peruano adaptado para adultos mayores.', 'music', 'Viernes 09:00 AM - Salón de Eventos', 0),
('course-reposteria', 'Cocina Saludable y Repostería', 'COURSE', 'Preparación de recetas nutritivas y postres bajos en azúcar.', 'utensils', 'Martes 03:30 PM - Cocina Taller', 0),
('event-aniversario', 'Ceremonia de Aniversario CAM Huacho - EsSalud', 'EVENT', 'Celebración institucional con presentaciones artísticas y reconocimientos.', 'award', 'Auditorio Principal EsSalud Huacho', 0),
('event-paseo', 'Paseo Recreativo a la Campiña de Huacho', 'EVENT', 'Jornada de integración, aire libre, dinámicas de grupo y almuerzo de confraternidad.', 'sun', 'Campiña de Huacho - Salida 08:00 AM', 0),
('event-feria', 'Feria Informativa de Salud Preventiva y Nutrición', 'EVENT', 'Tamizajes de presión, glucosa y charlas educativas para asegurados.', 'activity', 'Plaza de Armas de Huacho', 0),
('event-encuentro', 'Encuentro Intergeneracional CAM & Juventud', 'EVENT', 'Intercambio de experiencias y saberes tradicionales entre adultos mayores y estudiantes.', 'users', 'Salón de Usos Múltiples CAM Huacho', 0);

INSERT INTO `beneficiaries` (`dni`, `first_names`, `last_names`, `full_name`, `age`, `gender`, `phone`, `registration_source`) VALUES
('15420934', 'ROSA MARIA', 'FLORES HUAMÁN', 'FLORES HUAMÁN, ROSA MARIA', 68, 'F', '984512344', 'DATABASE'),
('09812456', 'CARLOS ALBERTO', 'HUAMÁN PICHILINGUE', 'HUAMÁN PICHILINGUE, CARLOS ALBERTO', 72, 'M', '976543210', 'DATABASE'),
('10293847', 'LUCÍA ESPERANZA', 'NICHO BAZALAR', 'NICHO BAZALAR, LUCÍA ESPERANZA', 65, 'F', '981234567', 'DATABASE'),
('08765432', 'JORGE LUIS', 'VENTOCILLA CLAROS', 'VENTOCILLA CLAROS, JORGE LUIS', 74, 'M', '992384756', 'DATABASE'),
('15647382', 'CARMEN ROSA', 'SOLÓRZANO CHUMBES', 'SOLÓRZANO CHUMBES, CARMEN ROSA', 70, 'F', '945678123', 'DATABASE'),
('09182736', 'SEGUNDO TEODORO', 'LA ROSA MEDINA', 'LA ROSA MEDINA, SEGUNDO TEODORO', 79, 'M', '912345678', 'DATABASE'),
('10928374', 'ANA MARÍA', 'TORREALBA CHIRINOS', 'TORREALBA CHIRINOS, ANA MARÍA', 67, 'F', '965432187', 'DATABASE'),
('15893021', 'MANUEL JESUS', 'CHANGANAQUI DIAZ', 'CHANGANAQUI DIAZ, MANUEL JESUS', 71, 'M', '934567890', 'DATABASE'),
('08493012', 'HILDA BEATRIZ', 'MONTESINOS VEGA', 'MONTESINOS VEGA, HILDA BEATRIZ', 76, 'F', '987123456', 'DATABASE'),
('15029384', 'VICTOR RAÚL', 'ALOR PALACIOS', 'ALOR PALACIOS, VICTOR RAÚL', 73, 'M', '921876543', 'DATABASE');

-- Fin del script de inicialización
