const axios = require('axios');

const IPFS_GATEWAY = 'http://127.0.0.1:8080/ipfs/';
const CID = 'QmdECAVFUgvAiNjhzw173UdtqkZGktshXeNSYLrpCcj9QX'; // Replace with actual CID
const scannedRFID = 'RFID12345678';

async function verifyRFIDTag() {
  try {
    const response = await axios.get(`${IPFS_GATEWAY}${CID}`);
    const data = response.data;

    if (data.rfidTag === scannedRFID) {
      console.log(`✅ Access Granted for ${data.name} (${data.employeeId})`);
    } else {
      console.log(`❌ Access Denied: RFID Mismatch`);
    }
  } catch (error) {
    console.error('⚠️ Error fetching employee data from IPFS:', error.message);
  }
}

verifyRFIDTag();
