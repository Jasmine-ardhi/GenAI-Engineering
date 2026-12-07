
import { getUniversityInformation } from "./data/lookupUniversityInformation.js";

console.log("\nTesting existing topic:");
console.log(getUniversityInformation("attendance"));

console.log("\nTesting unknown topic:");
console.log(getUniversityInformation("hostel"));
