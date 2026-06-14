CREATE DATABASE IF NOT EXISTS guardianship_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE guardianship_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) DEFAULT 'controller',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_passwords (
    user_id INT NOT NULL PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_base (
    id_ashla INT AUTO_INCREMENT PRIMARY KEY,
    case_number VARCHAR(100),
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    id_number VARCHAR(20) UNIQUE,
    birth_date DATE,
    gender VARCHAR(20),
    phone VARCHAR(50),
    email VARCHAR(255),
    status VARCHAR(100) DEFAULT 'פעיל',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wards_living (
    id_ashla INT NOT NULL PRIMARY KEY,
    type_residence VARCHAR(255),
    name_institution VARCHAR(255),
    address VARCHAR(255),
    city VARCHAR(255),
    street VARCHAR(255),
    house_number VARCHAR(20),
    apartment VARCHAR(20),
    zip VARCHAR(20),
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_ordain (
    id_ashla INT NOT NULL PRIMARY KEY,
    ordain_date DATE,
    type_ordain VARCHAR(255),
    is_temporary BOOLEAN DEFAULT FALSE,
    inspector VARCHAR(255),
    attorney VARCHAR(255),
    court_case VARCHAR(255),
    court_name VARCHAR(255),
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_bank_account (
    id_ashla INT NOT NULL PRIMARY KEY,
    bank_name VARCHAR(255),
    branch INT,
    account_number VARCHAR(255),
    account_owner VARCHAR(255),
    iban VARCHAR(255),
    balance_day_appointment DECIMAL(15,2),
    notes TEXT,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_national_security (
    id_ashla INT NOT NULL PRIMARY KEY,
    bi_number VARCHAR(100),
    bi_status VARCHAR(100),
    disability_allowance DECIMAL(15,2),
    age_allowance DECIMAL(15,2),
    dependents_allowance DECIMAL(15,2),
    branch_care VARCHAR(255),
    allowances_type VARCHAR(255),
    allowances_amount DECIMAL(15,2),
    bi_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_health (
    id_ashla INT NOT NULL PRIMARY KEY,
    hmo VARCHAR(100),
    health_status VARCHAR(255),
    diagnoses TEXT,
    medications TEXT,
    allergies TEXT,
    doctor_name VARCHAR(255),
    doctor_phone VARCHAR(50),
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_caregiver (
    id_ashla INT NOT NULL PRIMARY KEY,
    caregiver_name VARCHAR(255),
    caregiver_role VARCHAR(255),
    caregiver_phone VARCHAR(50),
    caregiver_agency VARCHAR(255),
    caregiver_hours VARCHAR(100),
    caregiver_notes TEXT,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_contacts (
    id_ashla INT NOT NULL PRIMARY KEY,
    contact1_name VARCHAR(255),
    contact1_phone VARCHAR(50),
    contact1_relation VARCHAR(100),
    contact2_name VARCHAR(255),
    contact2_phone VARCHAR(50),
    contact2_relation VARCHAR(100),
    emergency_contact VARCHAR(255),
    emergency_phone VARCHAR(50),
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_misc (
    id_ashla INT NOT NULL PRIMARY KEY,
    religion VARCHAR(100),
    nationality VARCHAR(100),
    languages VARCHAR(255),
    hobbies VARCHAR(255),
    general_notes TEXT,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS controller_wards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    controller_id INT NOT NULL,
    ward_id INT NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (controller_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (ward_id) REFERENCES wards_base(id_ashla) ON DELETE CASCADE,
    UNIQUE(controller_id, ward_id)
);

CREATE TABLE IF NOT EXISTS visits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ward_id INT NOT NULL,
    controller_id INT,
    controller_name VARCHAR(255),
    date DATETIME NOT NULL,
    notes TEXT,
    receipt_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ward_id) REFERENCES wards_base(id_ashla) ON DELETE CASCADE,
    FOREIGN KEY (controller_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ward_id INT NOT NULL,
    path VARCHAR(500) NOT NULL,
    name VARCHAR(255) NOT NULL,
    date DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ward_id) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);
