/**
 * Quasar I/O Module
 * Biblioteca de entrada e saída, arquivos e streams para a linguagem Quasar
 */

const fs = require('fs');
const path = require('path');
const { QuasarCallable } = require('../../runtime/runtime');

// === FUNÇÕES DE ARQUIVO ===
class ReadFileFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const filePath = args[0];
        const encoding = args[1] || 'utf8';
        
        if (typeof filePath !== 'string') throw new Error("readFile() requires file path");
        
        try {
            return fs.readFileSync(filePath, encoding);
        } catch (error) {
            throw new Error(`Failed to read file: ${error.message}`);
        }
    }
    toString() { return "<native fn readFile>"; }
}

class WriteFileFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const filePath = args[0];
        const data = args[1];
        const encoding = args[2] || 'utf8';
        
        if (typeof filePath !== 'string') throw new Error("writeFile() requires file path");
        
        try {
            fs.writeFileSync(filePath, data, encoding);
            return true;
        } catch (error) {
            throw new Error(`Failed to write file: ${error.message}`);
        }
    }
    toString() { return "<native fn writeFile>"; }
}

class AppendFileFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const filePath = args[0];
        const data = args[1];
        const encoding = args[2] || 'utf8';
        
        if (typeof filePath !== 'string') throw new Error("appendFile() requires file path");
        
        try {
            fs.appendFileSync(filePath, data, encoding);
            return true;
        } catch (error) {
            throw new Error(`Failed to append file: ${error.message}`);
        }
    }
    toString() { return "<native fn appendFile>"; }
}

class FileExistsFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') return false;
        return fs.existsSync(filePath);
    }
    toString() { return "<native fn fileExists>"; }
}

class DeleteFileFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') throw new Error("deleteFile() requires file path");
        
        try {
            fs.unlinkSync(filePath);
            return true;
        } catch (error) {
            throw new Error(`Failed to delete file: ${error.message}`);
        }
    }
    toString() { return "<native fn deleteFile>"; }
}

// === FUNÇÕES DE DIRETÓRIO ===
class ListDirFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const dirPath = args[0] || '.';
        
        try {
            return fs.readdirSync(dirPath);
        } catch (error) {
            throw new Error(`Failed to list directory: ${error.message}`);
        }
    }
    toString() { return "<native fn listDir>"; }
}

class CreateDirFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const dirPath = args[0];
        const recursive = args[1] || false;
        
        if (typeof dirPath !== 'string') throw new Error("createDir() requires directory path");
        
        try {
            fs.mkdirSync(dirPath, { recursive });
            return true;
        } catch (error) {
            throw new Error(`Failed to create directory: ${error.message}`);
        }
    }
    toString() { return "<native fn createDir>"; }
}

class GetFileStatsFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const filePath = args[0];
        if (typeof filePath !== 'string') throw new Error("getFileStats() requires file path");
        
        try {
            const stats = fs.statSync(filePath);
            return {
                size: stats.size,
                isFile: stats.isFile(),
                isDirectory: stats.isDirectory(),
                created: stats.birthtime,
                modified: stats.mtime,
                accessed: stats.atime,
                permissions: stats.mode
            };
        } catch (error) {
            throw new Error(`Failed to get file stats: ${error.message}`);
        }
    }
    toString() { return "<native fn getFileStats>"; }
}

module.exports = {
    name: 'io',
    version: '1.0.0',
    description: 'Input/Output and file system library for Quasar',
    
    functions: {
        'readFile': ReadFileFunction,
        'writeFile': WriteFileFunction,
        'appendFile': AppendFileFunction,
        'fileExists': FileExistsFunction,
        'deleteFile': DeleteFileFunction,
        'listDir': ListDirFunction,
        'createDir': CreateDirFunction,
        'getFileStats': GetFileStatsFunction
    }
};