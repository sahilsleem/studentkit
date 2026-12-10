/**
 * Client-side synthetic dataset generator for JSON, CSV, SQL, and TypeScript.
 */

export type MockFieldType =
  | 'id'
  | 'uuid'
  | 'fullName'
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'username'
  | 'phone'
  | 'company'
  | 'jobTitle'
  | 'city'
  | 'country'
  | 'price'
  | 'integer'
  | 'boolean'
  | 'date'
  | 'status'
  | 'url'
  | 'ipAddress';

export interface MockFieldSpec {
  name: string;
  type: MockFieldType;
}

const FIRST_NAMES = [
  'Aarav', 'Maya', 'Liam', 'Sophia', 'Noah', 'Zara', 'Ethan', 'Priya', 'Lucas', 'Ananya',
  'Oliver', 'Elena', 'Mateo', 'Nadia', 'Caleb', 'Hannah', 'Rohan', 'Chloe', 'Daniel', 'Sana'
];
const LAST_NAMES = [
  'Sharma', 'Patel', 'Rivera', 'Chen', 'Kim', 'Anderson', 'Walker', 'Nair', 'Lopez', 'Bennett',
  'Foster', 'Singh', 'Miller', 'Brooks', 'Iyer', 'Diaz', 'Campbell', 'Khan', 'Wright', 'Reed'
];
const COMPANIES = [
  'Northstar Labs', 'Vanguard Cloud', 'Pinnacle Study', 'Oakridge Systems', 'Beacon Analytics',
  'Brightline Digital', 'Cobalt Bio', 'Summit Robotics', 'Harbor Health', 'Keystone Edu'
];
const TITLES = [
  'Software Engineer', 'Data Analyst', 'Product Designer', 'Research Fellow', 'Operations Lead',
  'Systems Architect', 'Teaching Assistant', 'ML Engineer', 'Finance Associate', 'UX Researcher'
];
const CITIES = [
  'Austin', 'Toronto', 'London', 'Bengaluru', 'Seattle', 'Berlin', 'Singapore', 'Chicago', 'Melbourne', 'Boston'
];
const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'India', 'Germany', 'Singapore', 'Australia', 'Netherlands'
];
const STATUSES = ['active', 'pending', 'completed', 'verified', 'archived'];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

function randomUuid(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export const MOCK_PRESETS: Record<string, MockFieldSpec[]> = {
  users: [
    { name: 'id', type: 'id' },
    { name: 'full_name', type: 'fullName' },
    { name: 'email', type: 'email' },
    { name: 'role', type: 'jobTitle' },
    { name: 'city', type: 'city' },
    { name: 'active', type: 'boolean' },
    { name: 'joined_at', type: 'date' }
  ],
  orders: [
    { name: 'order_id', type: 'uuid' },
    { name: 'customer', type: 'fullName' },
    { name: 'email', type: 'email' },
    { name: 'amount', type: 'price' },
    { name: 'items', type: 'integer' },
    { name: 'status', type: 'status' },
    { name: 'order_date', type: 'date' }
  ],
  students: [
    { name: 'student_id', type: 'id' },
    { name: 'name', type: 'fullName' },
    { name: 'email', type: 'email' },
    { name: 'score', type: 'integer' },
    { name: 'country', type: 'country' },
    { name: 'enrolled', type: 'boolean' }
  ],
  logs: [
    { name: 'request_id', type: 'uuid' },
    { name: 'ip_address', type: 'ipAddress' },
    { name: 'endpoint', type: 'url' },
    { name: 'status', type: 'status' },
    { name: 'timestamp', type: 'date' }
  ]
};

export function generateMockRows(fields: MockFieldSpec[], count: number): Record<string, unknown>[] {
  const safeCount = Math.max(1, Math.min(500, count));
  const rows: Record<string, unknown>[] = [];

  for (let i = 0; i < safeCount; i++) {
    const first = pick(FIRST_NAMES);
    const last = pick(LAST_NAMES);
    const row: Record<string, unknown> = {};

    for (const f of fields) {
      if (!f.name.trim()) continue;
      switch (f.type) {
        case 'id':
          row[f.name] = i + 1;
          break;
        case 'uuid':
          row[f.name] = randomUuid();
          break;
        case 'firstName':
          row[f.name] = first;
          break;
        case 'lastName':
          row[f.name] = last;
          break;
        case 'fullName':
          row[f.name] = `${first} ${last}`;
          break;
        case 'email':
          row[f.name] = `${first.toLowerCase()}.${last.toLowerCase()}${randInt(1, 99)}@example.edu`;
          break;
        case 'username':
          row[f.name] = `${first.toLowerCase()}_${last.toLowerCase().slice(0, 4)}${randInt(10, 99)}`;
          break;
        case 'phone':
          row[f.name] = `+1-${randInt(201, 989)}-555-${String(randInt(1000, 9999))}`;
          break;
        case 'company':
          row[f.name] = pick(COMPANIES);
          break;
        case 'jobTitle':
          row[f.name] = pick(TITLES);
          break;
        case 'city':
          row[f.name] = pick(CITIES);
          break;
        case 'country':
          row[f.name] = pick(COUNTRIES);
          break;
        case 'price':
          row[f.name] = Number((Math.random() * 290 + 10).toFixed(2));
          break;
        case 'integer':
          row[f.name] = randInt(1, 100);
          break;
        case 'boolean':
          row[f.name] = Math.random() > 0.3;
          break;
        case 'date': {
          const d = new Date(Date.now() - randInt(0, 365) * 86400000);
          row[f.name] = d.toISOString().slice(0, 10);
          break;
        }
        case 'status':
          row[f.name] = pick(STATUSES);
          break;
        case 'url':
          row[f.name] = `https://api.example.org/v1/items/${randInt(100, 999)}`;
          break;
        case 'ipAddress':
          row[f.name] = `${randInt(10, 223)}.${randInt(0, 255)}.${randInt(0, 255)}.${randInt(1, 254)}`;
          break;
      }
    }
    rows.push(row);
  }
  return rows;
}
