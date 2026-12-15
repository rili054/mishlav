

CREATE TABLE IF NOT EXISTS users (
    id INT  PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) DEFAULT 'controller',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS password_table (
    user_id INT NOT NULL PRIMARY KEY,
    hash_password VARCHAR(255) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    
);

-- CREATE TABLE IF NOT EXISTS user_passwords (
--     id INT  PRIMARY KEY,
--     user_id INT NOT NULL UNIQUE,
--     password VARCHAR(255) NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
-- );



CREATE TABLE IF NOT EXISTS wards_base (
    id_ashla INT  PRIMARY KEY,
    case_nmber INT NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    status VARCHAR(100),
    birth_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS controller_wards (
    id INT  PRIMARY KEY,
    controllerId INT NOT NULL,
    wardId INT NOT NULL,
    assignedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (controllerId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (wardId) REFERENCES wards_base(id_Ashla) ON DELETE CASCADE,
    
    UNIQUE(controllerId, wardId)
);
CREATE TABLE IF NOT EXISTS wards_living (
    id_ashla INT NOT NULL,
    type_residence VARCHAR(255) NOT NULL,
    name_institution VARCHAR(255),
    address VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
       FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wardsֹֹֹֹֹ_ordain (
    id_ashla INT NOT NULL,
    ordain_date DATE NOT NULL,
    type_ordain VARCHAR(255) NOT NULL,
    is_temporary BOOLEAN NOT NULL,
    Inspector VARCHAR(255) NOT NULL,
    attorney VARCHAR(255) NOT NULL,
    court_case VARCHAR(255) NOT NULL,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_bank_acount (
    id_ashla INT NOT NULL,
    bank_name VARCHAR(255) NOT NULL,
    branch INT NOT NULL,
    account_number VARCHAR(255) NOT NULL,
    Balance_day_appointment DECIMAL(15, 2) NOT NULL,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wards_documentAndReports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    report_parta BOOLEAN DEFAULT FALSE,
    file_name VARCHAR(255),
    file_path VARCHAR(255),
    file_type VARCHAR(50),
    id_ashla INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS wards_national_security (
    id_ashla INT NOT NULL,
    brunch_care VARCHAR(255) NOT NULL,
    allowances_type VARCHAR(255) NOT NULL,
    allowances_amount DECIMAL(15, 2) NOT NULL, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

-- CREATE TABLE IF NOT EXISTS wards (
--     id INT AUTO_INCREMENT PRIMARY KEY,
--     id_ashla INT NOT NULL,
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
--     FOREIGN KEY (id_ashla) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
-- );

CREATE TABLE IF NOT EXISTS visits (
    wardId INT not null,
    date DATETIME NOT NULL,
    notes TEXT,
    controllerName VARCHAR(255),
    controllerId INT not null,
    receiptUrl VARCHAR(500),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wardId) REFERENCES wards_base(id_Ashla) ON DELETE CASCADE,
    FOREIGN KEY (controllerId) REFERENCES users(id) ON DELETE cascade,
    primary key(wardID,controllerId,date)
);

CREATE TABLE IF NOT EXISTS documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    wardId INT NOT NULL,
    path VARCHAR(500) NOT NULL,
    name VARCHAR(255) NOT NULL,
    date DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wardId) REFERENCES wards_base(id_ashla) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ward_assignments (
    id INT  PRIMARY KEY,
    wardId INT NOT NULL,
    controllerId INT NOT NULL,
    assigned_by INT NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP  ,
    removed_at TIMESTAMP NULL,
    FOREIGN KEY (wardId) REFERENCES wards_base(id_ashla) ON DELETE CASCADE,
    FOREIGN KEY (controllerId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE cascade,
    UNIQUE KEY unique_active_assignment (wardId, controllerId)
);

CREATE TABLE chat_conversations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chat_participants (
  conversation_id INT NOT NULL,
  user_id INT NOT NULL,
  PRIMARY KEY (conversation_id, user_id),
  FOREIGN KEY (conversation_id) REFERENCES chat_conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE chat_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  conversation_id INT NOT NULL,
  sender_id INT NOT NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  needs_followup BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (conversation_id) REFERENCES chat_conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert default admin user (password is 'Admin1234' hashed with bcrypt)
-- INSERT INTO users (name, email, role) VALUES 
-- ('מנהל ראשי', 'admin@guardian.org', 'admin')
-- ON DUPLICATE KEY UPDATE id = id;

-- INSERT INTO user_passwords (user_id, password) VALUES
-- (1, '$2b$10$QzEgXuicUhBMNoMrtHhbC.hMCCGsqmDW9lKt71BNC3kKcbr24UNWa')
-- ON DUPLICATE KEY UPDATE password = password;
-- );

-- -- Insert default admin user (password is 'admin123' hashed with bcrypt)
-- INSERT INTO admins (name, email, password, role) VALUES 
-- ('מנהל ראשי', 'mishlav@gmail.com', '$2b$10$QzEgXuicUhBMNoMrtHhbC.hMCCGsqmDW9lKt71BNC3kKcbr24UNWa', 'admin')
-- ON DUPLICATE KEY UPDATE id = id;
