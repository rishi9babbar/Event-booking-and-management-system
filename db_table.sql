use eventdb;
CREATE TABLE IF NOT EXISTS event_booking_history  (
    id INT AUTO_INCREMENT PRIMARY KEY,
    event_name  varchar(200) NOT NULL,
event_loc VARCHAR(200) NOT NULL,
event_date_time datetime NOT NULL,
booked_by VARCHAR(150) NOT NULL,
no_tickets  INT NOT NULL,
 total_price BIGINT NOT NULL ,
 phn_no VARCHAR(20) NOT NULL,
spl_req blob , 
 payment_status VARCHAR(20) );




