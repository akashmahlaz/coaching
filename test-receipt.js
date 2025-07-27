function generateReceiptId(courseId) {
  const timestamp = Date.now().toString(36);
  const courseHash = courseId.slice(-6);
  return `c_${courseHash}_${timestamp}`;
}

const testCourseId = '507f1f77bcf86cd799439011'; // Sample MongoDB ObjectId
const receipt = generateReceiptId(testCourseId);
console.log('Receipt:', receipt);
console.log('Length:', receipt.length);
console.log('Under 40 chars:', receipt.length <= 40);
