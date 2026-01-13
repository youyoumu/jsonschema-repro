import fs from "node:fs/promises";
import path from "node:path";
import { performance } from "node:perf_hooks";
import Ajv from "ajv";

const startRead = performance.now();
const currentDir = process.cwd();
const schemaPath = path.join(currentDir, "dictionary-term-bank-v3-schema.json");
const instancePath = path.join(currentDir, "term_bank_1.json");

const schemaString = await fs.readFile(schemaPath, "utf8");
const instanceString = await fs.readFile(instancePath, "utf8");

console.log(
	`Reading schema and instance files took ${(performance.now() - startRead).toFixed(3)}ms`,
);

// 2. Parsing JSON
const startParse = performance.now();
const schema = JSON.parse(schemaString);
const instance = JSON.parse(instanceString);
console.log(
	`Parsing schema and instance JSONs took ${(performance.now() - startParse).toFixed(3)}ms`,
);

// 3. Validation Loop
const startValidate = performance.now();
const ajv = new Ajv();
const validate = ajv.compile(schema);
instance.forEach((item, index) => {
	const wrappedItem = [item];
	const ok = validate(wrappedItem);
	console.log(
		`${index} -- ${(performance.now() - startValidate).toFixed(3)}ms -- ${ok}`,
	);
});

console.log(
	`Validating JSONs took ${(performance.now() - startValidate).toFixed(3)}ms`,
);
