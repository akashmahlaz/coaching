import fs from 'fs';

const files = [
  'app/api/faculty/[id]/route.ts',
  'app/api/reviews/[id]/route.ts', 
  'app/api/students/[studentId]/meetings/route.ts',
  'app/api/students/[studentId]/payments/route.ts',
  'app/api/teachers/[teacherId]/courses/route.ts'
];

files.forEach(file => {
  if (!fs.existsSync(file)) {
    console.log(`File not found: ${file}`);
    return;
  }
  
  let content = fs.readFileSync(file, 'utf8');
  
  // Extract parameter names from the filename
  let paramName = 'id';
  if (file.includes('[studentId]')) paramName = 'studentId';
  else if (file.includes('[teacherId]')) paramName = 'teacherId';
  else if (file.includes('[meetingId]')) paramName = 'meetingId';
  
  const destructuring = `const { ${paramName} } = await params;`;
  
  // Find all HTTP method functions and add destructuring
  const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
  
  httpMethods.forEach(method => {
    // Look for pattern: session auth check followed by connection
    const authPattern = new RegExp(
      `(export async function ${method}[^{]*{[^}]*const session = await auth\\(\\);[^}]*}[^}]*}[^}]*)(const client = await clientPromise;)`,
      'g'
    );
    
    if (content.match(authPattern)) {
      content = content.replace(authPattern, `$1\n    ${destructuring}\n    $2`);
    }
  });
  
  fs.writeFileSync(file, content);
  console.log(`Fixed ${file}`);
});

console.log('All files processed!');
