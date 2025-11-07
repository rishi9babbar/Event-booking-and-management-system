import pymysql
from pymysql import MySQLError as Error

def get_db_connection():
    """Return a MySQL connection using mysql-connector.

    Adjust host/port/user/password/database as needed for your environment.
    Raises MySQL Error on failure so callers can decide how to handle it.
    """
    try:
        conn = pymysql.connect(
            host="127.0.0.1",
            port=3306,
            user="root",
            password="Qwerty123@",
            database="eventdb",
            cursorclass=pymysql.cursors.DictCursor
        )
        return conn
    except Error as err:
        # Print a helpful message and re-raise so the caller can handle or exit
        print(f"Failed to get DB connection: {err}")
        raise
