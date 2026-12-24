/**
 * Quasar Validation Module
 * Biblioteca de validação de dados para a linguagem Quasar
 */

const { QuasarCallable } = require('../../runtime/runtime');

// === VALIDAÇÃO DE EMAIL ===
class ValidateEmailFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const email = args[0];
        if (typeof email !== 'string') return false;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    toString() { return "<native fn validateEmail>"; }
}

// === VALIDAÇÃO DE CPF ===
class ValidateCPFFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const cpf = args[0];
        if (typeof cpf !== 'string') return false;
        
        const cleanCPF = cpf.replace(/[^\d]/g, '');
        if (cleanCPF.length !== 11) return false;
        
        // Verificar se todos os dígitos são iguais
        if (/^(\d)\1{10}$/.test(cleanCPF)) return false;
        
        // Calcular dígitos verificadores
        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
        }
        let digit1 = 11 - (sum % 11);
        if (digit1 > 9) digit1 = 0;
        
        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
        }
        let digit2 = 11 - (sum % 11);
        if (digit2 > 9) digit2 = 0;
        
        return parseInt(cleanCPF.charAt(9)) === digit1 && parseInt(cleanCPF.charAt(10)) === digit2;
    }
    toString() { return "<native fn validateCPF>"; }
}

// === VALIDAÇÃO DE CNPJ ===
class ValidateCNPJFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const cnpj = args[0];
        if (typeof cnpj !== 'string') return false;
        
        const cleanCNPJ = cnpj.replace(/[^\d]/g, '');
        if (cleanCNPJ.length !== 14) return false;
        
        // Calcular primeiro dígito verificador
        const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
        let sum1 = 0;
        for (let i = 0; i < 12; i++) {
            sum1 += parseInt(cleanCNPJ.charAt(i)) * weights1[i];
        }
        let digit1 = sum1 % 11;
        digit1 = digit1 < 2 ? 0 : 11 - digit1;
        
        // Calcular segundo dígito verificador
        const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
        let sum2 = 0;
        for (let i = 0; i < 13; i++) {
            sum2 += parseInt(cleanCNPJ.charAt(i)) * weights2[i];
        }
        let digit2 = sum2 % 11;
        digit2 = digit2 < 2 ? 0 : 11 - digit2;
        
        return parseInt(cleanCNPJ.charAt(12)) === digit1 && parseInt(cleanCNPJ.charAt(13)) === digit2;
    }
    toString() { return "<native fn validateCNPJ>"; }
}

// === VALIDAÇÃO DE TELEFONE BRASILEIRO ===
class ValidatePhoneBRFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const phone = args[0];
        if (typeof phone !== 'string') return false;
        
        const cleanPhone = phone.replace(/[^\d]/g, '');
        // Celular: 11 dígitos (com 9), Fixo: 10 dígitos
        return cleanPhone.length === 11 || cleanPhone.length === 10;
    }
    toString() { return "<native fn validatePhoneBR>"; }
}

module.exports = {
    name: 'validation',
    version: '1.0.0',
    description: 'Data validation library for Quasar',
    
    functions: {
        'validateEmail': ValidateEmailFunction,
        'validateCPF': ValidateCPFFunction,
        'validateCNPJ': ValidateCNPJFunction,
        'validatePhoneBR': ValidatePhoneBRFunction
    }
};