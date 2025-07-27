import fs from 'fs';

// Add destructuring line to all function blocks
const addDestructuringToFile = (filePath, paramName) => {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Add destructuring after each function's try block start  
  const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
  
  httpMethods.forEach(method => {
    const destructuring = `const { ${paramName} } = await params;`;
    
    // Pattern: export async function METHOD(...) { try { 
    const pattern = new RegExp(
      `(export async function ${method}[^{]*{[^}]*try {)([^}]*)(const client = await clientPromise;)`,
      'g'
    );
    
    content = content.replace(pattern, (match, start, middle, clientLine) => {
      // Only add if not already present
      if (middle.includes(`const { ${paramName} }`)) {
        return match;
      }
      return `${start}${middle}    ${destructuring}\n    ${clientLine}`;
    });
  });
  
  // Also fix database name
  content = content.replace(/db\.client\("coaching"\)/g, 'db.client("coaching-upsc")');
  content = content.replace(/db\("coaching"\)/g, 'db("coaching-upsc")');
  
  fs.writeFileSync(filePath, content);
  console.log(`Fixed ${filePath}`);
};

// Fix remaining files
addDestructuringToFile('app/api/reviews/[id]/route.ts', 'id');
addDestructuringToFile('app/api/students/[studentId]/meetings/route.ts', 'studentId');
addDestructuringToFile('app/api/students/[studentId]/payments/route.ts', 'studentId');
addDestructuringToFile('app/api/teachers/[teacherId]/courses/route.ts', 'teacherId');

console.log('All files processed!');
