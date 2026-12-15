-- טבלת תפקידים מותאמים אישית
CREATE TABLE IF NOT EXISTS roles (
    id INT  PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    access_all_wards BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    foreign key (id) references users(id) on delete cascade
);

-- הרשאות טאבים לכל תפקיד
CREATE TABLE IF NOT EXISTS role_tab_permissions (
    role_id INT NOT NULL,
    tab_key VARCHAR(50) NOT NULL,
    PRIMARY KEY (role_id, tab_key),
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- קישור משתמש לתפקיד מותאם (אופציונלי - אם NULL משתמשים ב-role הרגיל)
ALTER TABLE users ADD COLUMN IF NOT EXISTS custom_role_id INT NULL,
    ADD FOREIGN KEY (custom_role_id) REFERENCES roles(id) ON DELETE SET NULL;
