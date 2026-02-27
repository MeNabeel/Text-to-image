const axios = require('axios');

async function testRegister() {
    try {
        const res = await axios.post('http://localhost:5000/api/auth/register', {
            name: 'Test User 2',
            email: 'test2@example.com',
            password: 'password123'
        });
        console.log('Register Success:', res.data);
    } catch (err) {
        console.error('Register Failed:', err.response ? err.response.data : err.message);
    }
}

testRegister();
