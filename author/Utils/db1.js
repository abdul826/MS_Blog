import mysql from 'mysql2/promise';

let connection;

try {
  connection = await mysql.createConnection({
    host: '127.0.0.1',        // ✅ FORCE IPv4
    port: 3306,
    user: 'root',
    password: '',             // ✅ empty password exactly like PHP
    database: 'blog_authors'
  });

  console.log('✅ MySQL Connected (Node.js)');
} catch (err) {
  console.error('❌ Node MySQL Connection Failed');
  console.error(err);
}

export default connection;