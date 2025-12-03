import { script } from './src/ui/client';
import vm from 'vm';
import fs from 'fs';

console.log("Validating script syntax...");
try {
    new vm.Script(script);
    fs.writeFileSync('debug_result.txt', 'VALID');
} catch (e) {
    fs.writeFileSync('debug_result.txt', 'ERROR: ' + e);
}
