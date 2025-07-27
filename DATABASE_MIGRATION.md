# Database Configuration Improvement

## Problem
Previously, every API route was hardcoding the database name like this:
```typescript
const client = await clientPromise;
const db = client.db("coaching"); // Database name hardcoded
```

## Solution
Now we specify the database name in the MongoDB URI and use a helper function.

## Changes Made

### 1. Updated `lib/db.ts`
- Added `getDatabase()` helper function
- Database name now comes from the URI

### 2. Updated Environment Variables
Add database name to your MongoDB URI in `.env.local`:

```bash
# Before (without database name)
MONGODB_URI=mongodb://localhost:27017

# After (with database name)
MONGODB_URI=mongodb://localhost:27017/coaching

# For MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/coaching?retryWrites=true&w=majority
```

### 3. Updated API Routes Pattern

**Before:**
```typescript
import clientPromise from '@/lib/db';

export async function GET() {
  const client = await clientPromise;
  const db = client.db("coaching"); // Hardcoded database name
  // ... rest of code
}
```

**After:**
```typescript
import { getDatabase } from '@/lib/db';

export async function GET() {
  const db = await getDatabase(); // Database name from URI
  // ... rest of code
}
```

## Benefits

1. **DRY Principle**: Database name defined in one place
2. **Environment Flexibility**: Easy to change database per environment
3. **Cleaner Code**: Less repetition in route files
4. **Better Maintainability**: Single point of configuration
5. **Standard Practice**: Follows MongoDB best practices

## Migration Steps

1. **Update Environment Variable:**
   ```bash
   # In .env.local
   MONGODB_URI=mongodb://localhost:27017/coaching
   ```

2. **Run the Migration Script:**
   ```bash
   node update-db-imports.mjs
   ```

3. **Manual Updates (if needed):**
   - Replace `import clientPromise from '@/lib/db'` with `import { getDatabase } from '@/lib/db'`
   - Replace database connection pattern as shown above

## Files Already Updated
- ✅ `lib/db.ts` - Added helper function
- ✅ `app/api/meetings/attendance/route.ts` - Updated to use new pattern
- ✅ `app/api/courses/route.ts` - Partially updated (needs completion)

## Next Steps
1. Update your `.env.local` file with the database name in URI
2. Run the migration script to update remaining route files
3. Test all API endpoints to ensure they work correctly
4. Consider creating different database names for different environments (dev, staging, prod)

## Environment-Specific Database Names
```bash
# Development
MONGODB_URI=mongodb://localhost:27017/coaching-dev

# Staging  
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/coaching-staging

# Production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/coaching-prod
```
