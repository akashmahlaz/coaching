const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

// Find all API route files with [id] or [userId] patterns
const files = [
  'app/api/admin/teacher-applications/[id]/approve/route.ts',
  'app/api/admin/teacher-applications/[id]/reject/route.ts', 
  'app/api/admin/users/[id]/route.ts',
  'app/api/courses/[id]/route.ts',
  'app/api/faculty/[id]/route.ts',
  'app/api/reviews/[id]/route.ts',
  'app/api/students/[studentId]/meetings/route.ts',
  'app/api/students/[studentId]/payments/route.ts',
  'app/api/teachers/[teacherId]/courses/route.ts',
  'app/api/testimonials/[id]/route.ts',
  'app/api/zoom/meetings/[meetingId]/route.ts'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`Skipping ${file} - file not found`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace all parameter type definitions
  content = content.replace(
    /{ params }: { params: { ([^}]+) } }/g,
    '{ params }: { params: Promise<{ $1 }> }'
  );
  
  // Add await params destructuring after session check but before using params
  const functions = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
  
  functions.forEach(func => {
    const regex = new RegExp(
      `(export async function ${func}[^{]+{[^}]*}[^}]*}[^}]*)(params\\.[a-zA-Z]+)`,
      'g'
    );
    
    // Find all param usage patterns and get the param names
    const paramMatches = content.match(/params\.([a-zA-Z]+)/g);
    if (paramMatches) {
      const paramNames = [...new Set(paramMatches.map(m => m.replace('params.', '')))];
      
      if (paramNames.length > 0) {
        const destructuring = `const { ${paramNames.join(', ')} } = await params;`;
        
        // Insert destructuring after session check
        content = content.replace(
          /(export async function [A-Z]+[^{]*{[^}]*const session = await auth\(\);[^}]*}[^}]*})/,
          `$1\n\n    ${destructuring}`
        );
        
        // Replace all params.paramName with just paramName
        paramNames.forEach(paramName => {
          content = content.replace(new RegExp(`params\\.${paramName}`, 'g'), paramName);
        });
      }
    }
  });
  
  fs.writeFileSync(filePath, content);
  console.log(`Fixed ${file}`);
});

console.log('All files processed!');
