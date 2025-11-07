import mysql.connector
# Establishing the connection
eventdb = mysql.connector.connect(
   host="127.0.0.1",
   user="root",
   password="Qwerty123@"
  
)
# Printing the connection object
print(eventdb)