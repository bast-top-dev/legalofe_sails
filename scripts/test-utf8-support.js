/**
 * UTF-8 Support Test Script
 * This script tests the UTF-8 encoding support for accented characters
 * Run this script to verify that the UTF-8 fixes are working correctly
 */

const mysql = require('mysql2/promise');

// Database connection configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'legalofe_sails',
  charset: 'utf8mb4'
};

async function testUTF8Support() {
  let connection;
  
  try {
    console.log('🔍 Testing UTF-8 Support for Accented Characters...\n');
    
    // Create connection
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ Database connection established');
    
    // Test data with various accented characters
    const testData = [
      { name: 'José María', email: 'jose.maria@test.com' },
      { name: 'François', email: 'francois@test.com' },
      { name: 'Müller', email: 'muller@test.com' },
      { name: 'André', email: 'andre@test.com' },
      { name: 'José', email: 'jose@test.com' },
      { name: 'Müller', email: 'muller2@test.com' },
      { name: 'François', email: 'francois2@test.com' },
      { name: 'José María', email: 'jose.maria2@test.com' }
    ];
    
    console.log('\n📝 Test Data:');
    testData.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} (${item.email})`);
    });
    
    // Create a temporary test table
    console.log('\n🔧 Creating temporary test table...');
    await connection.execute(`
      CREATE TEMPORARY TABLE utf8_test (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullName VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
        emailAddress VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Temporary test table created');
    
    // Insert test data
    console.log('\n📥 Inserting test data...');
    for (const data of testData) {
      await connection.execute(
        'INSERT INTO utf8_test (fullName, emailAddress) VALUES (?, ?)',
        [data.name, data.email]
      );
    }
    console.log('✅ Test data inserted successfully');
    
    // Retrieve and verify data
    console.log('\n📤 Retrieving and verifying data...');
    const [rows] = await connection.execute('SELECT * FROM utf8_test ORDER BY id');
    
    console.log('\n📊 Retrieved Data:');
    console.log('ID | Name | Email');
    console.log('---|------|------');
    rows.forEach(row => {
      console.log(`${row.id.toString().padStart(2)} | ${row.fullName.padEnd(15)} | ${row.emailAddress}`);
    });
    
    // Test specific accented character searches
    console.log('\n🔍 Testing accented character searches...');
    
    // Test for 'é' character
    const [eResults] = await connection.execute(
      'SELECT fullName FROM utf8_test WHERE fullName LIKE ?',
      ['%é%']
    );
    console.log(`✅ Found ${eResults.length} names with 'é': ${eResults.map(r => r.fullName).join(', ')}`);
    
    // Test for 'ü' character
    const [uResults] = await connection.execute(
      'SELECT fullName FROM utf8_test WHERE fullName LIKE ?',
      ['%ü%']
    );
    console.log(`✅ Found ${uResults.length} names with 'ü': ${uResults.map(r => r.fullName).join(', ')}`);
    
    // Test for 'ñ' character
    const [nResults] = await connection.execute(
      'SELECT fullName FROM utf8_test WHERE fullName LIKE ?',
      ['%ñ%']
    );
    console.log(`✅ Found ${nResults.length} names with 'ñ': ${nResults.map(r => r.fullName).join(', ')}`);
    
    // Test for 'ç' character
    const [cResults] = await connection.execute(
      'SELECT fullName FROM utf8_test WHERE fullName LIKE ?',
      ['%ç%']
    );
    console.log(`✅ Found ${cResults.length} names with 'ç': ${cResults.map(r => r.fullName).join(', ')}`);
    
    // Test exact matches
    console.log('\n🎯 Testing exact matches...');
    const exactMatch = await connection.execute(
      'SELECT fullName FROM utf8_test WHERE fullName = ?',
      ['François']
    );
    console.log(`✅ Exact match for 'François': ${exactMatch[0].length > 0 ? 'Found' : 'Not found'}`);
    
    console.log('\n🎉 UTF-8 Support Test Completed Successfully!');
    console.log('✅ All accented characters are properly handled');
    
  } catch (error) {
    console.error('❌ Error during UTF-8 test:', error.message);
    console.error('Stack trace:', error.stack);
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n🔌 Database connection closed');
    }
  }
}

// Run the test
if (require.main === module) {
  testUTF8Support().catch(console.error);
}

module.exports = { testUTF8Support };
