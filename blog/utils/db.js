import mysql from 'mysql2/promise'; // Here we import promise so we await

// Creating a pool -> A collection of reusable database connections
const pool = mysql.createPool({
    host: '127.0.0.1',        // ✅ FORCE IPv4
    port: 3306,
    user: 'root',
    password: '',             // ✅ empty password exactly like PHP
    database: 'blog_authors',
    waitForConnections : true, // If all requests are busy so use this next request will wait
    connectionLimit: 10,    // Maximum number of open connections to MySQL
    queueLimit: 0   // Number of requests that can wait for a free connection
});

// Test Connection Setup
try {
    // getConnection
    /* 
    Pool checks for free connection
    If available → gives one
    If not → creates a new one (within limit)
    If limit reached → request waits
    */
    const connection = await pool.getConnection();
    console.log(`MYSQL Connected Pool`);
    connection.release();   //Returns the connection back to pool
} catch (error) {
    console.error('❌ MySQL Connection Failed:');
    console.log(error);
    
}

export default pool;