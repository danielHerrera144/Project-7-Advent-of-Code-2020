const fs = require('fs');

// Read and parse input - handle different line endings
const input = fs.readFileSync('day4.txt', 'utf-8');

// Split on double newlines (handling Windows \r\n and Unix \n)
const passports = input.split(/\r?\n\r?\n/).map(passport => {
  const fields = passport.split(/\s+/);
  const obj = {};
  fields.forEach(field => {
    const [key, value] = field.split(':');
    obj[key] = value;
  });
  return obj;
});

console.log(`Total passports found: ${passports.length}`);

// Part 1: Check if all required fields exist
function isValidPart1(passport) {
  const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];
  return required.every(field => passport[field] !== undefined);
}

// Part 2: Validate field values
function isValidPart2(passport) {
  // Check required fields exist
  if (!isValidPart1(passport)) return false;
  
  // byr (Birth Year) - 4 digits, between 1920 and 2002
  const byr = parseInt(passport.byr, 10);
  if (!/^\d{4}$/.test(passport.byr) || byr < 1920 || byr > 2002) return false;
  
  // iyr (Issue Year) - 4 digits, between 2010 and 2020
  const iyr = parseInt(passport.iyr, 10);
  if (!/^\d{4}$/.test(passport.iyr) || iyr < 2010 || iyr > 2020) return false;
  
  // eyr (Expiration Year) - 4 digits, between 2020 and 2030
  const eyr = parseInt(passport.eyr, 10);
  if (!/^\d{4}$/.test(passport.eyr) || eyr < 2020 || eyr > 2030) return false;
  
  // hgt (Height) - number followed by cm or in
  const hgtMatch = passport.hgt.match(/^(\d+)(cm|in)$/);
  if (!hgtMatch) return false;
  const hgt = parseInt(hgtMatch[1], 10);
  const unit = hgtMatch[2];
  if (unit === 'cm' && (hgt < 150 || hgt > 193)) return false;
  if (unit === 'in' && (hgt < 59 || hgt > 76)) return false;
  
  // hcl (Hair Color) - # followed by exactly 6 hex digits
  if (!/^#[0-9a-f]{6}$/.test(passport.hcl)) return false;
  
  // ecl (Eye Color) - one of: amb blu brn gry grn hzl oth
  const validEcl = ['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth'];
  if (!validEcl.includes(passport.ecl)) return false;
  
  // pid (Passport ID) - 9-digit number (including leading zeros)
  if (!/^\d{9}$/.test(passport.pid)) return false;
  
  return true;
}

// Count valid passports
const validPart1 = passports.filter(isValidPart1).length;
const validPart2 = passports.filter(isValidPart2).length;

console.log(`Part 1 - Valid passports: ${validPart1}`);
console.log(`Part 2 - Valid passports: ${validPart2}`);