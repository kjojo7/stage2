-- Create Database
CREATE DATABASE IF NOT EXISTS crpms;
USE crpms;

-- Create User Table
CREATE TABLE IF NOT EXISTS user (
  UserID INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Services Table
CREATE TABLE IF NOT EXISTS services (
  ServiceCode VARCHAR(20) PRIMARY KEY,
  ServiceName VARCHAR(100) NOT NULL,
  ServicePrice DECIMAL(10, 2) NOT NULL
);

-- Create Car Table
CREATE TABLE IF NOT EXISTS car (
  PlateNumber VARCHAR(20) PRIMARY KEY,
  type VARCHAR(50) NOT NULL,
  Model VARCHAR(50) NOT NULL,
  ManufacturingYear INT NOT NULL,
  DriverPhone VARCHAR(15) NOT NULL,
  MechanicName VARCHAR(100) NOT NULL
);

-- Create Service Record Table
CREATE TABLE IF NOT EXISTS servicerecord (
  RecordNumber VARCHAR(20) PRIMARY KEY,
  ServiceDate DATE NOT NULL,
  PlateNumber VARCHAR(20) NOT NULL,
  ServiceCode VARCHAR(20) NOT NULL,
  FOREIGN KEY (PlateNumber) REFERENCES car(PlateNumber),
  FOREIGN KEY (ServiceCode) REFERENCES services(ServiceCode)
);

-- Create Payment Table
CREATE TABLE IF NOT EXISTS payment (
  PaymentNumber VARCHAR(20) PRIMARY KEY,
  AmountPaid DECIMAL(10, 2) NOT NULL,
  PaymentDate DATE NOT NULL,
  RecordNumber VARCHAR(20) NOT NULL,
  FOREIGN KEY (RecordNumber) REFERENCES servicerecord(RecordNumber)
);

-- Insert Sample Services
INSERT INTO services (ServiceCode, ServiceName, ServicePrice) VALUES
('SRV001', 'Engine repair', 150000),
('SRV002', 'Transmission repair', 80000),
('SRV003', 'Oil Change', 60000),
('SRV004', 'Chain replacement', 40000),
('SRV005', 'Disc replacement', 400000),
('SRV006', 'Wheel alignment', 5000);
