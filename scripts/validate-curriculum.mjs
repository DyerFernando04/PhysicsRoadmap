import {fileURLToPath} from 'node:url';
import {readCurriculum} from './curriculum-validator.mjs';
try{const result=readCurriculum(fileURLToPath(new URL('../curriculum/',import.meta.url)));console.log('Curriculum validation passed.');console.table(result);}catch(error){console.error('Curriculum validation failed:',error.message);process.exitCode=1;}
