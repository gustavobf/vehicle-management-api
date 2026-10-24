-- Brands
INSERT INTO brand (country, name)
VALUES ('Japan', 'Toyota'),
       ('Japan', 'Honda'),
       ('Germany', 'Volkswagen'),
       ('United States', 'Chevrolet'),
       ('Italy', 'Fiat');

-- Models
INSERT INTO model (name)
VALUES ('Corolla'),
       ('Civic'),
       ('T-Cross'),
       ('Onix'),
       ('Argo');

-- Dealerships
INSERT INTO dealership (cnpj, name)
VALUES ('43.112.230/0001-09', 'Toyota Paulista - Sao Paulo'),
       ('52.320.610/0001-20', 'Honda Prime - Rio de Janeiro'),
       ('18.765.432/0001-10', 'Volkswagen Auto Center - Curitiba'),
       ('37.987.654/0001-70', 'Chevrolet Nova - Belo Horizonte'),
       ('29.111.222/0001-50', 'Fiat Minas - Contagem'),
       ('08.456.789/0001-32', 'Ford Norte - Recife');

-- Cars
INSERT INTO car (manufacturing, color, name, plate, door, power, model_id, brand_id, dealership_id)
VALUES (2018, 'White', 'Corolla XEi 2.0', 'ABC1D23', 4, 177, 1, 1, 1),
    (2020, 'Black', 'Civic Touring 1.5 Turbo', 'DEF2G34', 4, 173, 2, 2, 2),
    (2022, 'Silver', 'T-Cross Highline 250 TSI', 'GHI3J45', 4, 150, 3, 3, 3),
    (2023, 'Red', 'Onix Premier 1.0 Turbo', 'JKL4M56', 4, 116, 4, 4, 4),
    (2022, 'Gray', 'Argo Trekking 1.3', 'MNO5P67', 4, 107, 5, 5, 5),
    (2021, 'White', 'Corolla GLi 2.0', 'PQR6S78', 4, 177, 1, 1, 1),
    (2022, 'Blue', 'Corolla Cross XRE Hybrid', 'STU7V89', 4, 122, 1, 1, 1),
    (2021, 'Gray', 'Civic EXL 2.0', 'VWX8Y90', 4, 155, 2, 2, 2),
    (2023, 'Black', 'T-Cross Comfortline 200 TSI', 'YZA9B01', 4, 128, 3, 3, 3),
    (2022, 'White', 'Onix LTZ 1.0 Turbo', 'BCD0E12', 4, 116, 4, 4, 4);

-- Users
INSERT INTO app_user (username, password, email, active)
VALUES ('user_john', '$2a$10$ZlakZVAe9JkLFILmqo6f5.6yZXtWqcFfO8BEd4B/Hv5rD8Bwy7Eeq', 'john@email.com', true),
       ('admin_jane', '$2a$10$ZlakZVAe9JkLFILmqo6f5.6yZXtWqcFfO8BEd4B/Hv5rD8Bwy7Eeq', 'jane@email.com', true),
       ('mike_smith', '$2a$10$ZlakZVAe9JkLFILmqo6f5.6yZXtWqcFfO8BEd4B/Hv5rD8Bwy7Eeq', 'mike.smith@email.com', true),
       ('anna_lee', '$2a$10$ZlakZVAe9JkLFILmqo6f5.6yZXtWqcFfO8BEd4B/Hv5rD8Bwy7Eeq', 'anna.lee@email.com', true);

-- Roles
INSERT INTO role (name)
VALUES ('ROLE_USER'),
       ('ROLE_ADMIN');

-- User Roles
INSERT INTO user_role (user_id, role_id)
VALUES (1, 1),
       (2, 1),
       (2, 2),
       (3, 1),
       (4, 1);

-- Ads
INSERT INTO ad (car_id, user_id, price, description, active)
VALUES (1, 1, 96900.00, 'One owner, full service history, and recent inspection.', true),
       (2, 3, 128900.00, 'Low mileage, original paint, and complete documentation.', true),
       (8, 4, 119900.00, 'Dealer serviced, new tires, and ready for immediate delivery.', true),
       (9, 1, 87900.00, 'Comfortable family SUV with complete maintenance records.', true),
       (10, 3, 132500.00, 'Top trim, leather seats, and 360-degree camera.', true);

-- Orders
INSERT INTO app_order (ad_id, buyer_id, order_date, status, total_price)
VALUES (1, 2, DATEADD('DAY', -12, CURRENT_TIMESTAMP), 'PENDING', 106590.00),
       (2, 4, DATEADD('DAY', -35, CURRENT_TIMESTAMP), 'COMPLETED', 141790.00),
       (3, 1, DATEADD('DAY', -48, CURRENT_TIMESTAMP), 'CANCELLED', 131890.00),
       (5, 4, DATEADD('DAY', -3, CURRENT_TIMESTAMP), 'PENDING', 145750.00);

-- Additional development data: 285 realistic, related rows across the domain tables.
INSERT INTO brand (country, name)
VALUES ('United States', 'Ford'),
       ('Japan', 'Nissan'),
       ('South Korea', 'Hyundai'),
       ('France', 'Renault'),
       ('Germany', 'BMW'),
       ('Germany', 'Mercedes-Benz'),
       ('Germany', 'Audi'),
       ('South Korea', 'Kia'),
       ('France', 'Peugeot'),
       ('France', 'Citroen'),
       ('United States', 'Jeep'),
       ('Japan', 'Subaru'),
       ('Japan', 'Mazda'),
       ('Sweden', 'Volvo'),
       ('United States', 'Tesla'),
       ('Germany', 'Porsche'),
       ('Japan', 'Lexus'),
       ('China', 'BYD'),
       ('Japan', 'Mitsubishi'),
       ('Japan', 'Suzuki'),
       ('United Kingdom', 'Land Rover'),
       ('China', 'Chery'),
       ('China', 'GWM'),
       ('United Kingdom', 'MINI'),
       ('United Kingdom', 'Jaguar');

INSERT INTO model (name)
VALUES ('Ranger'),
       ('Kicks'),
       ('Creta'),
       ('Duster'),
       ('320i'),
       ('C 200'),
       ('Q3'),
       ('Sportage'),
       ('208'),
       ('C3'),
       ('Compass'),
       ('Forester'),
       ('CX-5'),
       ('XC60'),
       ('Model 3'),
       ('Macan'),
       ('NX'),
       ('Dolphin'),
       ('Eclipse Cross'),
       ('Vitara'),
       ('Discovery Sport'),
       ('Tiggo 7'),
       ('Haval H6'),
       ('Cooper'),
       ('E-Pace');

INSERT INTO dealership (cnpj, name)
VALUES ('45.123.672/0001-08', 'Ford Center - Sao Paulo'),
       ('32.654.321/0001-44', 'Nissan Vitoria - Rio de Janeiro'),
       ('27.345.678/0001-91', 'Hyundai Prime - Curitiba'),
       ('51.234.567/0001-26', 'Renault France Auto - Belo Horizonte'),
       ('14.567.890/0001-63', 'BMW Baviera Motors - Sao Paulo'),
       ('39.876.543/0001-17', 'Mercedes Estrela - Campinas'),
       ('62.109.876/0001-35', 'Audi Premium - Curitiba'),
       ('21.987.654/0001-72', 'Kia Autovia - Porto Alegre'),
       ('47.321.098/0001-54', 'Peugeot Lion Motors - Sao Paulo'),
       ('16.789.012/0001-83', 'Citroen Boulevard - Rio de Janeiro'),
       ('53.210.987/0001-19', 'Jeep Adventure - Belo Horizonte'),
       ('28.901.234/0001-67', 'Subaru Boxer Motors - Curitiba'),
       ('34.567.890/0001-42', 'Mazda Drive Center - Sao Paulo'),
       ('19.876.543/0001-05', 'Volvo Scandinavian Cars - Curitiba'),
       ('42.098.765/0001-31', 'Tesla Electric Motors - Sao Paulo'),
       ('25.432.109/0001-76', 'Porsche Stuttgart Motors - Sao Paulo'),
       ('58.765.432/0001-23', 'Lexus Premium - Rio de Janeiro'),
       ('31.098.765/0001-48', 'BYD E-Motion - Sao Paulo'),
       ('46.210.987/0001-92', 'Mitsubishi Rally Center - Recife'),
       ('17.654.321/0001-37', 'Suzuki Motor House - Campinas'),
       ('63.210.987/0001-14', 'Land Rover British Motors - Sao Paulo'),
       ('24.876.543/0001-59', 'Chery Tiggo Center - Goiania'),
       ('38.109.876/0001-81', 'GWM Haval Center - Sao Paulo'),
       ('55.678.901/0001-06', 'MINI Garage - Rio de Janeiro'),
       ('13.987.654/0001-28', 'Jaguar Prime Motors - Curitiba');

INSERT INTO car (manufacturing, color, name, plate, door, power, model_id, brand_id, dealership_id)
SELECT 2015 + MOD(numbers.X * 3, 11),
       CASE MOD(numbers.X, 6)
           WHEN 0 THEN 'White'
           WHEN 1 THEN 'Black'
           WHEN 2 THEN 'Silver'
           WHEN 3 THEN 'Blue'
           WHEN 4 THEN 'Red'
           ELSE 'Gray'
       END,
       CONCAT(model.name, ' ', CASE MOD(numbers.X, 4)
           WHEN 0 THEN 'Comfort'
           WHEN 1 THEN 'Premium'
           WHEN 2 THEN 'Sport'
           ELSE 'Touring'
       END),
       CONCAT('BRA', LPAD(CAST(numbers.X AS VARCHAR), 4, '0')),
       CASE WHEN MOD(numbers.X, 10) = 0 THEN 2 WHEN MOD(numbers.X, 5) = 0 THEN 5 ELSE 4 END,
       90 + MOD(numbers.X * 13, 241),
       model.id,
       brand.id,
       7 + MOD(numbers.X - 1, 25)
FROM SYSTEM_RANGE(1, 80) numbers
JOIN model ON model.id = 6 + MOD(numbers.X - 1, 25)
JOIN brand ON brand.id = model.id;

INSERT INTO ad (car_id, user_id, price, description, active)
SELECT 10 + X,
       1 + MOD(X - 1, 4),
       25000 + MOD(X * 7489, 175000),
       CASE MOD(X, 6)
           WHEN 0 THEN 'One owner, complete service history, and recent inspection.'
           WHEN 1 THEN 'Low mileage, original paint, and complete documentation.'
           WHEN 2 THEN 'Dealer serviced, new tires, and ready for immediate delivery.'
           WHEN 3 THEN 'Well kept, with maintenance records available for review.'
           WHEN 4 THEN 'Recently serviced, clean interior, and no outstanding finance.'
           ELSE 'Excellent condition, inspected, and available for a test drive.'
       END,
       true
FROM SYSTEM_RANGE(1, 80);

INSERT INTO app_order (ad_id, buyer_id, order_date, status, total_price)
SELECT 5 + X,
       1 + MOD(X, 4),
       DATEADD('DAY', -MOD(X * 7, 120), CURRENT_TIMESTAMP),
       CASE MOD(X, 3)
           WHEN 0 THEN 'PENDING'
           WHEN 1 THEN 'COMPLETED'
           ELSE 'CANCELLED'
       END,
       ROUND(ad.price * 1.10, 2)
FROM SYSTEM_RANGE(1, 50) numbers
JOIN ad ON ad.id = 5 + numbers.X;
