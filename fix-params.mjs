import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// List of all API route files that need fixing
const files = [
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
  
  // Replace parameter type definitions - handle both single and multiple params
  content = content.replace(
    /{ params }: { params: { ([^}]+) } }/g,
    '{ params }: { params: Promise<{ $1 }> }'
  );
  
  // Find all params.paramName usages to determine parameter names
  const paramMatches = content.match(/params\.([a-zA-Z]+)/g);
  if (paramMatches) {
    const paramNames = [...new Set(paramMatches.map(m => m.replace('params.', '')))];
    
    if (paramNames.length > 0) {
      const destructuring = `const { ${paramNames.join(', ')} } = await params;`;
      
      // For each HTTP method, add destructuring after auth check
      const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
      
      httpMethods.forEach(method => {
        const methodRegex = new RegExp(
          `(export async function ${method}[^{]*{[^}]*const session = await auth\\(\\);[^}]*}[^}]*})`,
          'g'
        );
        
        if (content.match(methodRegex)) {
          content = content.replace(methodRegex, `$1\n\n    ${destructuring}`);
        }
      });
      
      // Replace all params.paramName with just paramName
      paramNames.forEach(paramName => {
        content = content.replace(new RegExp(`params\\.${paramName}`, 'g'), paramName);
      });
    }
  }
  
  fs.writeFileSync(filePath, content);
  console.log(`Fixed ${file}`);
});

console.log('All files processed!');
