-- הוסף עמודות חסרות לטבלת wards_base
ALTER TABLE wards_base 
ADD COLUMN id_number VARCHAR(20),
ADD COLUMN gender VARCHAR(10),
ADD COLUMN phone VARCHAR(20),
ADD COLUMN email VARCHAR(255),
ADD COLUMN case_number INT;
