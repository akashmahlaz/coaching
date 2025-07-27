import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const files = [
  { file: 'app/api/admin/users/[id]/route.ts', params: ['id'] },
  { file: 'app/api/courses/[id]/route.ts', params: ['id'] },
  { file: 'app/api/faculty/[id]/route.ts', params: ['id'] },
  { file: 'app/api/reviews/[id]/route.ts', params: ['id'] },
  { file: 'app/api/students/[studentId]/meetings/route.ts', params: ['studentId'] },
  { file: 'app/api/students/[studentId]/payments/route.ts', params: ['studentId'] },
  { file: 'app/api/teachers/[teacherId]/courses/route.ts', params: ['teacherId'] },
  { file: 'app/api/testimonials/[id]/route.ts', params: ['id'] },
  { file: 'app/api/zoom/meetings/[meetingId]/route.ts', params: ['meetingId'] }
];

files.forEach(({file, params}) => {
  const filePath = path.join(__dirname, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`Skipping ${file} - file not found`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf8');
  
  const destructuring = `const { ${params.join(', ')} } = await params;`;
  
  // Add destructuring after auth check for each HTTP method
  content = content.replace(
    /(if \(!session[^}]*}\s*)/g, 
    `$1\n    ${destructuring}\n`
  );
  
  fs.writeFileSync(filePath, content);
  console.log(`Fixed ${file}`);
});

console.log('All files processed!');
