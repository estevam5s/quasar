/**
 * Quasar Language Standard Library
 * Built-in functions and utilities
 */

const { QuasarCallable, QuasarList, QuasarDict } = require('../runtime/runtime');

// Built-in functions
class LengthFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const obj = args[0];
        if (obj instanceof QuasarList) {
            return obj.length();
        }
        if (obj instanceof QuasarDict) {
            return obj.size();
        }
        if (typeof obj === 'string') {
            return obj.length;
        }
        throw new Error("Object does not support length operation");
    }
    
    toString() { return "<native fn length>"; }
}

class TypeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (value === null) return 'space';
        if (value instanceof QuasarList) return 'list';
        if (value instanceof QuasarDict) return 'dict';
        if (typeof value === 'boolean') return value ? 'energy' : 'matter';
        return typeof value;
    }
    
    toString() { return "<native fn type>"; }
}

class RangeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const limit = args[0];
        if (typeof limit !== 'number') {
            throw new Error("Range argument must be a number");
        }
        
        const elements = [];
        for (let i = 0; i < limit; i++) {
            elements.push(i);
        }
        
        return new QuasarList(elements);
    }
    
    toString() { return "<native fn range>"; }
}

class InputFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        // Simplified input - in real implementation would use readline
        return "user_input_placeholder";
    }
    
    toString() { return "<native fn input>"; }
}

class AbsorbFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const prompt = args[0] || "";
        if (typeof prompt !== 'string') {
            throw new Error("Absorb prompt must be a string");
        }
        
        // Use Node.js readline for input in interactive mode
        try {
            const readlineSync = require('readline-sync');
            // Handle terminal compatibility issues
            const input = readlineSync.question(prompt);
            return input.trim();
        } catch (error) {
            // Fallback for non-interactive environments
            process.stdout.write(prompt);
            // Simulate user input for demonstration
            const demoInputs = ['1', '2', '10', '5', '3.14', '30', '45', '0'];
            const index = Math.floor(Math.random() * demoInputs.length);
            const simulatedInput = demoInputs[index];
            console.log(simulatedInput);
            return simulatedInput;
        }
    }
    
    toString() { return "<native fn absorb>"; }
}

class StrFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (value === null) return 'space';
        if (value === true) return 'energy';
        if (value === false) return 'matter';
        return value.toString();
    }
    
    toString() { return "<native fn str>"; }
}

class IntFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value === 'number') return Math.floor(value);
        if (typeof value === 'string') {
            const num = parseInt(value);
            if (isNaN(num)) throw new Error("Invalid number format");
            return num;
        }
        throw new Error("Cannot convert to int");
    }
    
    toString() { return "<native fn int>"; }
}

class FloatFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value === 'number') return value;
        if (typeof value === 'string') {
            const num = parseFloat(value);
            if (isNaN(num)) throw new Error("Invalid number format");
            return num;
        }
        throw new Error("Cannot convert to float");
    }
    
    toString() { return "<native fn float>"; }
}

// Math functions
class AbsFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Abs requires a number");
        return Math.abs(value);
    }
    
    toString() { return "<native fn abs>"; }
}

class MaxFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const a = args[0], b = args[1];
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("Max requires numbers");
        }
        return Math.max(a, b);
    }
    
    toString() { return "<native fn max>"; }
}

class MinFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const a = args[0], b = args[1];
        if (typeof a !== 'number' || typeof b !== 'number') {
            throw new Error("Min requires numbers");
        }
        return Math.min(a, b);
    }
    
    toString() { return "<native fn min>"; }
}

class SqrtFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Sqrt requires a number");
        return Math.sqrt(value);
    }
    
    toString() { return "<native fn sqrt>"; }
}

// String functions
class UpperFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'string') throw new Error("Upper requires a string");
        return value.toUpperCase();
    }
    
    toString() { return "<native fn upper>"; }
}

class LowerFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'string') throw new Error("Lower requires a string");
        return value.toLowerCase();
    }
    
    toString() { return "<native fn lower>"; }
}

class SplitFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const delimiter = args[1];
        if (typeof str !== 'string') throw new Error("Split requires a string");
        if (typeof delimiter !== 'string') throw new Error("Split delimiter must be a string");
        
        const parts = str.split(delimiter);
        return new QuasarList(parts);
    }
    
    toString() { return "<native fn split>"; }
}

class FindFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const searchStr = args[1];
        if (typeof str !== 'string') throw new Error("Find requires a string as first argument");
        if (typeof searchStr !== 'string') throw new Error("Find requires a string as second argument");
        
        const index = str.indexOf(searchStr);
        return index; // Returns -1 if not found, otherwise returns the index
    }
    
    toString() { return "<native fn find>"; }
}

class JoinFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const list = args[0];
        const separator = args[1];
        if (!(list instanceof QuasarList)) throw new Error("Join requires a list");
        if (typeof separator !== 'string') throw new Error("Join separator must be a string");
        
        return list.elements.join(separator);
    }
    
    toString() { return "<native fn join>"; }
}

// List functions
class PushFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const list = args[0];
        const element = args[1];
        if (!(list instanceof QuasarList)) throw new Error("Push requires a list");
        
        list.elements.push(element);
        return list;
    }
    
    toString() { return "<native fn push>"; }
}

class PopFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const list = args[0];
        if (!(list instanceof QuasarList)) throw new Error("Pop requires a list");
        if (list.elements.length === 0) throw new Error("Cannot pop from empty list");
        
        return list.elements.pop();
    }
    
    toString() { return "<native fn pop>"; }
}

class AppendFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const list = args[0];
        const element = args[1];
        if (!(list instanceof QuasarList)) {
            throw new Error("Append requires a list as first argument");
        }
        const newList = new QuasarList([...list.elements, element]);
        return newList;
    }
    
    toString() { return "<native fn append>"; }
}

class SortFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const list = args[0];
        if (!(list instanceof QuasarList)) throw new Error("Sort requires a list");
        
        const sorted = [...list.elements].sort((a, b) => {
            if (typeof a === 'number' && typeof b === 'number') return a - b;
            return String(a).localeCompare(String(b));
        });
        
        return new QuasarList(sorted);
    }
    
    toString() { return "<native fn sort>"; }
}

class ReverseFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const list = args[0];
        if (!(list instanceof QuasarList)) throw new Error("Reverse requires a list");
        
        const reversed = [...list.elements].reverse();
        return new QuasarList(reversed);
    }
    
    toString() { return "<native fn reverse>"; }
}

// Date and time functions
class NowFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return Date.now();
    }
    
    toString() { return "<native fn now>"; }
}

class DateFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    }
    
    toString() { return "<native fn date>"; }
}

class TimeFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return new Date().toTimeString().split(' ')[0]; // HH:MM:SS format
    }
    
    toString() { return "<native fn time>"; }
}

// Random functions
class RandomFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return Math.random();
    }
    
    toString() { return "<native fn random>"; }
}

class RandomIntFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const min = args[0];
        const max = args[1];
        if (typeof min !== 'number' || typeof max !== 'number') {
            throw new Error("RandomInt requires two numbers");
        }
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    toString() { return "<native fn random_int>"; }
}

// File system functions
class ReadFileFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') {
            throw new Error("ReadFile requires a string path");
        }
        
        try {
            const fs = require('fs');
            const content = fs.readFileSync(filePath, 'utf8');
            return content;
        } catch (error) {
            throw new Error(`Failed to read file '${filePath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn read_file>"; }
}

class WriteFileFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const filePath = args[0];
        const content = args[1];
        if (typeof filePath !== 'string') {
            throw new Error("WriteFile requires a string path");
        }
        if (typeof content !== 'string') {
            throw new Error("WriteFile requires string content");
        }
        
        try {
            const fs = require('fs');
            fs.writeFileSync(filePath, content, 'utf8');
            return `File '${filePath}' written successfully`;
        } catch (error) {
            throw new Error(`Failed to write file '${filePath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn write_file>"; }
}

class FileExistsFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') {
            throw new Error("FileExists requires a string path");
        }
        
        try {
            const fs = require('fs');
            return fs.existsSync(filePath);
        } catch (error) {
            return false;
        }
    }
    
    toString() { return "<native fn file_exists>"; }
}

class ReadCsvFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') {
            throw new Error("ReadCSV requires a string path");
        }
        
        try {
            const fs = require('fs');
            const content = fs.readFileSync(filePath, 'utf8');
            const lines = content.split('\n').filter(line => line.trim());
            const rows = lines.map(line => {
                const cells = line.split(',').map(cell => cell.trim());
                return new QuasarList(cells);
            });
            return new QuasarList(rows);
        } catch (error) {
            throw new Error(`Failed to read CSV file '${filePath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn read_csv>"; }
}

class ListDirectoryFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const dirPath = args[0];
        if (typeof dirPath !== 'string') {
            throw new Error("ListDirectory requires a string path");
        }
        
        try {
            const fs = require('fs');
            const items = fs.readdirSync(dirPath);
            return new QuasarList(items);
        } catch (error) {
            throw new Error(`Failed to list directory '${dirPath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn list_dir>"; }
}

class GetCurrentDirectoryFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        try {
            return process.cwd();
        } catch (error) {
            throw new Error(`Failed to get current directory: ${error.message}`);
        }
    }
    
    toString() { return "<native fn get_cwd>"; }
}

class ChangeDirectoryFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const dirPath = args[0];
        if (typeof dirPath !== 'string') {
            throw new Error("ChangeDirectory requires a string path");
        }
        
        try {
            process.chdir(dirPath);
            return `Changed directory to '${dirPath}'`;
        } catch (error) {
            throw new Error(`Failed to change directory to '${dirPath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn change_dir>"; }
}

class CreateDirectoryFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const dirPath = args[0];
        if (typeof dirPath !== 'string') {
            throw new Error("CreateDirectory requires a string path");
        }
        
        try {
            const fs = require('fs');
            fs.mkdirSync(dirPath, { recursive: true });
            return `Directory '${dirPath}' created successfully`;
        } catch (error) {
            throw new Error(`Failed to create directory '${dirPath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn create_dir>"; }
}

class GetFileInfoFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') {
            throw new Error("GetFileInfo requires a string path");
        }
        
        try {
            const fs = require('fs');
            const path = require('path');
            const stats = fs.statSync(filePath);
            
            const pairs = [
                { key: 'name', value: path.basename(filePath) },
                { key: 'path', value: path.resolve(filePath) },
                { key: 'size', value: stats.size },
                { key: 'is_file', value: stats.isFile() },
                { key: 'is_directory', value: stats.isDirectory() },
                { key: 'created', value: stats.birthtime.toISOString() },
                { key: 'modified', value: stats.mtime.toISOString() },
                { key: 'extension', value: path.extname(filePath) }
            ];
            
            return new QuasarDict(pairs);
        } catch (error) {
            throw new Error(`Failed to get file info for '${filePath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn get_file_info>"; }
}

class GetDirectoryStructureFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const dirPath = args[0];
        if (typeof dirPath !== 'string') {
            throw new Error("GetDirectoryStructure requires a string path");
        }
        
        try {
            const fs = require('fs');
            const path = require('path');
            
            const getStructure = (currentPath, depth = 0, maxDepth = 3) => {
                if (depth > maxDepth) return null;
                
                const stats = fs.statSync(currentPath);
                const item = {
                    'name': path.basename(currentPath),
                    'path': path.resolve(currentPath),
                    'type': stats.isDirectory() ? 'directory' : 'file',
                    'size': stats.size,
                    'children': []
                };
                
                if (stats.isDirectory()) {
                    try {
                        const items = fs.readdirSync(currentPath);
                        const children = items
                            .filter(name => !name.startsWith('.'))
                            .map(name => getStructure(path.join(currentPath, name), depth + 1, maxDepth))
                            .filter(child => child !== null);
                        item.children = new QuasarList(children.map(child => {
                            const childPairs = [
                                { key: 'name', value: child.name },
                                { key: 'path', value: child.path },
                                { key: 'type', value: child.type },
                                { key: 'size', value: child.size },
                                { key: 'children', value: child.children }
                            ];
                            return new QuasarDict(childPairs);
                        }));
                    } catch (error) {
                        // Skip directories we can't read
                    }
                }
                
                return item;
            };
            
            const structure = getStructure(dirPath);
            const structurePairs = [
                { key: 'name', value: structure.name },
                { key: 'path', value: structure.path },
                { key: 'type', value: structure.type },
                { key: 'size', value: structure.size },
                { key: 'children', value: structure.children }
            ];
            return new QuasarDict(structurePairs);
        } catch (error) {
            throw new Error(`Failed to get directory structure for '${dirPath}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn get_dir_structure>"; }
}

class FindFilesFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const dirPath = args[0];
        const pattern = args[1];
        if (typeof dirPath !== 'string') {
            throw new Error("FindFiles requires a string directory path");
        }
        if (typeof pattern !== 'string') {
            throw new Error("FindFiles requires a string pattern");
        }
        
        try {
            const fs = require('fs');
            const path = require('path');
            
            const findFiles = (currentPath, searchPattern) => {
                const results = [];
                const items = fs.readdirSync(currentPath);
                
                for (const item of items) {
                    const fullPath = path.join(currentPath, item);
                    const stats = fs.statSync(fullPath);
                    
                    if (stats.isFile() && item.includes(searchPattern)) {
                        results.push(path.resolve(fullPath));
                    } else if (stats.isDirectory() && !item.startsWith('.')) {
                        try {
                            results.push(...findFiles(fullPath, searchPattern));
                        } catch (error) {
                            // Skip directories we can't access
                        }
                    }
                }
                
                return results;
            };
            
            const foundFiles = findFiles(dirPath, pattern);
            return new QuasarList(foundFiles);
        } catch (error) {
            throw new Error(`Failed to find files in '${dirPath}' with pattern '${pattern}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn find_files>"; }
}

// Export all standard library functions
const stdlib = new Map([
    // Basic functions
    ['length', new LengthFunction()],
    ['type', new TypeFunction()],
    ['range', new RangeFunction()],
    ['input', new InputFunction()],
    ['absorb', new AbsorbFunction()],
    ['str', new StrFunction()],
    ['int', new IntFunction()],
    ['float', new FloatFunction()],
    
    // Math functions
    ['abs', new AbsFunction()],
    ['max', new MaxFunction()],
    ['min', new MinFunction()],
    ['sqrt', new SqrtFunction()],
    
    // String functions
    ['upper', new UpperFunction()],
    ['lower', new LowerFunction()],
    ['split', new SplitFunction()],
    ['find', new FindFunction()],
    ['join', new JoinFunction()],
    
    // List functions
    ['push', new PushFunction()],
    ['pop', new PopFunction()],
    ['append', new AppendFunction()],
    ['sort', new SortFunction()],
    ['reverse', new ReverseFunction()],
    
    // Date and time functions
    ['now', new NowFunction()],
    ['date', new DateFunction()],
    ['time', new TimeFunction()],
    
    // Random functions
    ['random', new RandomFunction()],
    ['random_int', new RandomIntFunction()],
    
    // File system functions
    ['read_file', new ReadFileFunction()],
    ['write_file', new WriteFileFunction()],
    ['file_exists', new FileExistsFunction()],
    ['read_csv', new ReadCsvFunction()],
    ['list_dir', new ListDirectoryFunction()],
    ['get_cwd', new GetCurrentDirectoryFunction()],
    ['change_dir', new ChangeDirectoryFunction()],
    ['create_dir', new CreateDirectoryFunction()],
    ['get_file_info', new GetFileInfoFunction()],
    ['get_dir_structure', new GetDirectoryStructureFunction()],
    ['find_files', new FindFilesFunction()]
]);

module.exports = stdlib;
