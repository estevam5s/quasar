/**
 * Quasar Cybersecurity Module
 * Biblioteca completa de cibersegurança para a linguagem Quasar
 */

const crypto = require('crypto');
const { QuasarCallable } = require('../../runtime/runtime');

// === FUNÇÕES DE HASH ===
class Md5Function extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (typeof data !== 'string') throw new Error("md5() requires a string");
        return crypto.createHash('md5').update(data).digest('hex');
    }
    toString() { return "<native fn md5>"; }
}

class Sha1Function extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (typeof data !== 'string') throw new Error("sha1() requires a string");
        return crypto.createHash('sha1').update(data).digest('hex');
    }
    toString() { return "<native fn sha1>"; }
}

class Sha256Function extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (typeof data !== 'string') throw new Error("sha256() requires a string");
        return crypto.createHash('sha256').update(data).digest('hex');
    }
    toString() { return "<native fn sha256>"; }
}

class Sha512Function extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (typeof data !== 'string') throw new Error("sha512() requires a string");
        return crypto.createHash('sha512').update(data).digest('hex');
    }
    toString() { return "<native fn sha512>"; }
}

// === FUNÇÕES DE CRIPTOGRAFIA ===
class GenerateKeyFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const length = args[0];
        if (typeof length !== 'number' || length <= 0) {
            throw new Error("generateKey() requires positive number");
        }
        return crypto.randomBytes(length).toString('hex');
    }
    toString() { return "<native fn generateKey>"; }
}

class EncryptAESFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const data = args[0];
        const key = args[1];
        
        if (typeof data !== 'string' || typeof key !== 'string') {
            throw new Error("encryptAES() requires strings");
        }
        
        try {
            const cipher = crypto.createCipher('aes-256-cbc', key);
            let encrypted = cipher.update(data, 'utf8', 'hex');
            encrypted += cipher.final('hex');
            return encrypted;
        } catch (error) {
            throw new Error(`Encryption failed: ${error.message}`);
        }
    }
    toString() { return "<native fn encryptAES>"; }
}

class DecryptAESFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const encryptedData = args[0];
        const key = args[1];
        
        if (typeof encryptedData !== 'string' || typeof key !== 'string') {
            throw new Error("decryptAES() requires strings");
        }
        
        try {
            const decipher = crypto.createDecipher('aes-256-cbc', key);
            let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
            decrypted += decipher.final('utf8');
            return decrypted;
        } catch (error) {
            throw new Error(`Decryption failed: ${error.message}`);
        }
    }
    toString() { return "<native fn decryptAES>"; }
}

// === FUNÇÕES DE ENCODING ===
class Base64EncodeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (typeof data !== 'string') throw new Error("base64Encode() requires a string");
        return Buffer.from(data, 'utf8').toString('base64');
    }
    toString() { return "<native fn base64Encode>"; }
}

class Base64DecodeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const encodedData = args[0];
        if (typeof encodedData !== 'string') throw new Error("base64Decode() requires a string");
        try {
            return Buffer.from(encodedData, 'base64').toString('utf8');
        } catch (error) {
            throw new Error(`Invalid base64 data: ${error.message}`);
        }
    }
    toString() { return "<native fn base64Decode>"; }
}

class UrlEncodeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const data = args[0];
        if (typeof data !== 'string') throw new Error("urlEncode() requires a string");
        return encodeURIComponent(data);
    }
    toString() { return "<native fn urlEncode>"; }
}

class UrlDecodeFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const encodedData = args[0];
        if (typeof encodedData !== 'string') throw new Error("urlDecode() requires a string");
        try {
            return decodeURIComponent(encodedData);
        } catch (error) {
            throw new Error(`Invalid URL encoding: ${error.message}`);
        }
    }
    toString() { return "<native fn urlDecode>"; }
}

// === GERAÇÃO DE SENHAS ===
class GeneratePasswordFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const length = args[0] || 12;
        const includeSymbols = args[1] || true;
        const includeNumbers = args[2] || true;
        const includeUppercase = args[3] || true;
        const includeLowercase = args[4] || true;
        
        if (typeof length !== 'number' || length <= 0) {
            throw new Error("generatePassword() requires positive length");
        }
        
        let charset = '';
        if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (includeNumbers) charset += '0123456789';
        if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        if (charset === '') {
            throw new Error("generatePassword() needs at least one character type");
        }
        
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = crypto.randomInt(0, charset.length);
            password += charset[randomIndex];
        }
        
        return password;
    }
    toString() { return "<native fn generatePassword>"; }
}

class CheckPasswordStrengthFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const password = args[0];
        if (typeof password !== 'string') throw new Error("checkPasswordStrength() requires a string");
        
        let score = 0;
        const checks = {
            length: password.length >= 8,
            lowercase: /[a-z]/.test(password),
            uppercase: /[A-Z]/.test(password),
            numbers: /\d/.test(password),
            symbols: /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password),
            longLength: password.length >= 12
        };
        
        score += checks.length ? 1 : 0;
        score += checks.lowercase ? 1 : 0;
        score += checks.uppercase ? 1 : 0;
        score += checks.numbers ? 1 : 0;
        score += checks.symbols ? 1 : 0;
        score += checks.longLength ? 1 : 0;
        
        let strength;
        if (score >= 5) strength = 'Strong';
        else if (score >= 3) strength = 'Medium';
        else strength = 'Weak';
        
        return {
            score,
            strength,
            checks,
            recommendations: this.getRecommendations(checks)
        };
    }
    
    getRecommendations(checks) {
        const recommendations = [];
        if (!checks.length) recommendations.push('Use at least 8 characters');
        if (!checks.lowercase) recommendations.push('Add lowercase letters');
        if (!checks.uppercase) recommendations.push('Add uppercase letters');
        if (!checks.numbers) recommendations.push('Add numbers');
        if (!checks.symbols) recommendations.push('Add special symbols');
        if (!checks.longLength) recommendations.push('Use 12+ characters for better security');
        return recommendations;
    }
    
    toString() { return "<native fn checkPasswordStrength>"; }
}

// === VALIDAÇÃO DE SEGURANÇA ===
class ValidateEmailFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const email = args[0];
        if (typeof email !== 'string') throw new Error("validateEmail() requires a string");
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    toString() { return "<native fn validateEmail>"; }
}

class SanitizeInputFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const input = args[0];
        if (typeof input !== 'string') throw new Error("sanitizeInput() requires a string");
        
        // Remove caracteres perigosos para prevenir XSS e injeção
        return input
            .replace(/[<>]/g, '') // Remove < e >
            .replace(/javascript:/gi, '') // Remove javascript:
            .replace(/on\w+\s*=/gi, '') // Remove event handlers
            .replace(/script/gi, '') // Remove script tags
            .trim();
    }
    toString() { return "<native fn sanitizeInput>"; }
}

class ValidateIPFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const ip = args[0];
        if (typeof ip !== 'string') throw new Error("validateIP() requires a string");
        
        // IPv4 validation
        const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
        
        // IPv6 validation (simplified)
        const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
        
        if (ipv4Regex.test(ip)) return { valid: true, version: 'IPv4' };
        if (ipv6Regex.test(ip)) return { valid: true, version: 'IPv6' };
        
        return { valid: false, version: null };
    }
    toString() { return "<native fn validateIP>"; }
}

// === ANÁLISE DE VULNERABILIDADES ===
class CheckSQLInjectionFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const input = args[0];
        if (typeof input !== 'string') throw new Error("checkSQLInjection() requires a string");
        
        const sqlPatterns = [
            /('|(\\')|(;\s*(select|insert|update|delete|drop|create|alter|exec))/gi,
            /(union\s+select)/gi,
            /(or\s+1\s*=\s*1)/gi,
            /(admin\'\s*--)/gi,
            /(\bor\b\s+\b\w+\b\s*=\s*\b\w+\b)/gi
        ];
        
        const detectedPatterns = [];
        const risks = [];
        
        sqlPatterns.forEach((pattern, index) => {
            if (pattern.test(input)) {
                detectedPatterns.push(index);
                switch (index) {
                    case 0: risks.push('Potential SQL injection with quotes or keywords'); break;
                    case 1: risks.push('Union-based SQL injection attempt'); break;
                    case 2: risks.push('Boolean-based SQL injection (or 1=1)'); break;
                    case 3: risks.push('Admin bypass attempt'); break;
                    case 4: risks.push('Generic boolean SQL injection'); break;
                }
            }
        });
        
        return {
            vulnerable: detectedPatterns.length > 0,
            patterns: detectedPatterns,
            risks: risks,
            riskLevel: detectedPatterns.length === 0 ? 'Low' : 
                      detectedPatterns.length <= 2 ? 'Medium' : 'High'
        };
    }
    toString() { return "<native fn checkSQLInjection>"; }
}

// === EXPORTAÇÃO DO MÓDULO ===
module.exports = {
    name: 'cybersecurity',
    version: '1.0.0',
    description: 'Complete cybersecurity library for Quasar',
    
    functions: {
        // Hash functions
        'md5': Md5Function,
        'sha1': Sha1Function,
        'sha256': Sha256Function,
        'sha512': Sha512Function,
        
        // Encryption
        'generateKey': GenerateKeyFunction,
        'encryptAES': EncryptAESFunction,
        'decryptAES': DecryptAESFunction,
        
        // Encoding
        'base64Encode': Base64EncodeFunction,
        'base64Decode': Base64DecodeFunction,
        'urlEncode': UrlEncodeFunction,
        'urlDecode': UrlDecodeFunction,
        
        // Password utilities
        'generatePassword': GeneratePasswordFunction,
        'checkPasswordStrength': CheckPasswordStrengthFunction,
        
        // Validation
        'validateEmail': ValidateEmailFunction,
        'sanitizeInput': SanitizeInputFunction,
        'validateIP': ValidateIPFunction,
        
        // Vulnerability analysis
        'checkSQLInjection': CheckSQLInjectionFunction
    },
    
    constants: {
        HASH_ALGORITHMS: ['md5', 'sha1', 'sha256', 'sha512'],
        ENCRYPTION_ALGORITHMS: ['aes-256-cbc', 'aes-192-cbc', 'aes-128-cbc'],
        PASSWORD_MIN_LENGTH: 8,
        PASSWORD_RECOMMENDED_LENGTH: 12
    }
};