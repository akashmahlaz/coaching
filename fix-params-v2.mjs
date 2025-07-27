import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
  
  // Find all params.paramName usages to determine parameter names
  const paramMatches = content.match(/params\.([a-zA-Z]+)/g);
  if (paramMatches) {
    const paramNames = [...new Set(paramMatches.map(m => m.replace('params.', '')))];
    
    if (paramNames.length > 0) {
      const destructuring = `const { ${paramNames.join(', ')} } = await params;`;
      
      // Add destructuring after each auth check for each HTTP method
      const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
      
      httpMethods.forEach(method => {
        // More specific regex to find the exact location after auth check
        const authPattern = new RegExp(
          `(export async function ${method}[^{]*{[^}]*try {[^}]*const session = await auth\\(\\);[^}]*}[^}]*}[^}]*if \\(!session[^}]*}[^}]*}[^}]*})`,
          'g'
        );
        
        // Alternative pattern for functions without if check
        const simpleAuthPattern = new RegExp(
          `(export async function ${method}[^{]*{[^}]*try {[^}]*const session = await auth\\(\\);)`,
          'g'
        );
        
        if (authPattern.test(content)) {
          content = content.replace(authPattern, `$1\n\n    ${destructuring}`);
        } else if (simpleAuthPattern.test(content)) {
          content = content.replace(simpleAuthPattern, `$1\n\n    ${destructuring}`);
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
