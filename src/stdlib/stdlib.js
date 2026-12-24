/**
 * Quasar Language Standard Library
 * Built-in functions and utilities
 */

const { QuasarCallable, QuasarList, QuasarDict, QuasarSet } = require('../runtime/runtime');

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
        if (obj instanceof QuasarSet) {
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
        if (value instanceof QuasarSet) return 'set';
        if (typeof value === 'boolean') return value ? 'energy' : 'matter';
        return typeof value;
    }
    
    toString() { return "<native fn type>"; }
}

class HasFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const obj = args[0];
        const key = args[1];
        
        if (obj instanceof QuasarDict) {
            return obj.has(key);
        }
        if (obj instanceof QuasarSet) {
            return obj.has(key);
        }
        if (typeof obj === 'object' && obj !== null) {
            return obj.hasOwnProperty(key);
        }
        
        throw new Error("Has operation not supported on this type");
    }
    
    toString() { return "<native fn has>"; }
}

class HasAttrFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const obj = args[0];
        const name = args[1];
        if (obj === null || typeof name !== 'string') return false;
        // Instância de classe Quasar
        if (obj && obj.fields instanceof Map) {
            return obj.fields.has(name) || !!obj.klass.findMethod(name);
        }
        // Dicionário
        if (obj instanceof QuasarDict) {
            return obj.has(name);
        }
        // Lista: atributos dinâmicos não suportados
        if (obj instanceof QuasarList) return false;
        // Objeto JS simples
        if (typeof obj === 'object') {
            return Object.prototype.hasOwnProperty.call(obj, name);
        }
        return false;
    }
    toString() { return '<native fn hasattr>'; }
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

class LogFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Log requires a number");
        if (value <= 0) throw new Error("Log requires a positive number");
        return Math.log(value);
    }
    
    toString() { return "<native fn log>"; }
}

class Log10Function extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const value = args[0];
        if (typeof value !== 'number') throw new Error("Log10 requires a number");
        if (value <= 0) throw new Error("Log10 requires a positive number");
        return Math.log10(value);
    }
    
    toString() { return "<native fn log10>"; }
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

// Advanced String functions
class ReplaceFunction extends QuasarCallable {
    arity() { return 3; }
    
    call(interpreter, args) {
        const str = args[0];
        const searchValue = args[1];
        const replaceValue = args[2];
        
        if (typeof str !== 'string') throw new Error("Replace requires a string as first argument");
        if (typeof searchValue !== 'string') throw new Error("Search value must be a string");
        if (typeof replaceValue !== 'string') throw new Error("Replace value must be a string");
        
        return str.replace(new RegExp(searchValue, 'g'), replaceValue);
    }
    
    toString() { return "<native fn replace>"; }
}

class SubstringFunction extends QuasarCallable {
    arity() { return 3; } // str, start, end
    
    call(interpreter, args) {
        const str = args[0];
        const start = args[1];
        const end = args[2] || str.length;
        
        if (typeof str !== 'string') throw new Error("Substring requires a string");
        if (typeof start !== 'number') throw new Error("Start index must be a number");
        if (typeof end !== 'number') throw new Error("End index must be a number");
        
        return str.substring(start, end);
    }
    
    toString() { return "<native fn substring>"; }
}

class CharAtFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const index = args[1];
        
        if (typeof str !== 'string') throw new Error("charAt requires a string");
        if (typeof index !== 'number') throw new Error("Index must be a number");
        
        if (index < 0 || index >= str.length) {
            return '';
        }
        
        return str.charAt(index);
    }
    
    toString() { return "<native fn charAt>"; }
}

class IndexOfFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const searchValue = args[1];
        
        if (typeof str !== 'string') throw new Error("indexOf requires a string");
        if (typeof searchValue !== 'string') throw new Error("Search value must be a string");
        
        return str.indexOf(searchValue);
    }
    
    toString() { return "<native fn indexOf>"; }
}

class TrimFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const str = args[0];
        if (typeof str !== 'string') throw new Error("Trim requires a string");
        return str.trim();
    }
    
    toString() { return "<native fn trim>"; }
}

class StartsWithFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const prefix = args[1];
        
        if (typeof str !== 'string') throw new Error("startsWith requires a string");
        if (typeof prefix !== 'string') throw new Error("Prefix must be a string");
        
        return str.startsWith(prefix);
    }
    
    toString() { return "<native fn startsWith>"; }
}

class EndsWithFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const str = args[0];
        const suffix = args[1];
        
        if (typeof str !== 'string') throw new Error("endsWith requires a string");
        if (typeof suffix !== 'string') throw new Error("Suffix must be a string");
        
        return str.endsWith(suffix);
    }
    
    toString() { return "<native fn endsWith>"; }
}

class PadStartFunction extends QuasarCallable {
    arity() { return 3; } // str, targetLength, padString
    
    call(interpreter, args) {
        const str = args[0];
        const targetLength = args[1];
        const padString = args[2] || ' ';
        
        if (typeof str !== 'string') throw new Error("padStart requires a string");
        if (typeof targetLength !== 'number') throw new Error("Target length must be a number");
        if (typeof padString !== 'string') throw new Error("Pad string must be a string");
        
        return str.padStart(targetLength, padString);
    }
    
    toString() { return "<native fn padStart>"; }
}

class PadEndFunction extends QuasarCallable {
    arity() { return 3; }
    
    call(interpreter, args) {
        const str = args[0];
        const targetLength = args[1];
        const padString = args[2] || ' ';
        
        if (typeof str !== 'string') throw new Error("padEnd requires a string");
        if (typeof targetLength !== 'number') throw new Error("Target length must be a number");
        if (typeof padString !== 'string') throw new Error("Pad string must be a string");
        
        return str.padEnd(targetLength, padString);
    }
    
    toString() { return "<native fn padEnd>"; }
}

// === DATE AND TIME FUNCTIONS ===

class NowFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return Date.now(); // Returns timestamp in milliseconds
    }
    
    toString() { return "<native fn now>"; }
}

class DateFunction extends QuasarCallable {
    arity() { return -1; } // Variable arguments
    
    call(interpreter, args) {
        if (args.length === 0) {
            return new Date();
        } else if (args.length === 1) {
            if (typeof args[0] === 'number') {
                return new Date(args[0]); // From timestamp
            } else if (typeof args[0] === 'string') {
                return new Date(args[0]); // From string
            }
        } else if (args.length >= 3) {
            // Year, month, day, hour, minute, second
            const year = args[0];
            const month = args[1] - 1; // JavaScript months are 0-indexed
            const day = args[2];
            const hour = args[3] || 0;
            const minute = args[4] || 0;
            const second = args[5] || 0;
            return new Date(year, month, day, hour, minute, second);
        }
        
        throw new Error("Invalid arguments for Date constructor");
    }
    
    toString() { return "<native fn Date>"; }
}

class GetYearFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getYear requires a Date object");
        return date.getFullYear();
    }
    
    toString() { return "<native fn getYear>"; }
}

class GetMonthFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getMonth requires a Date object");
        return date.getMonth() + 1; // Return 1-indexed month
    }
    
    toString() { return "<native fn getMonth>"; }
}

class GetDayFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getDay requires a Date object");
        return date.getDate();
    }
    
    toString() { return "<native fn getDay>"; }
}

class GetHourFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getHour requires a Date object");
        return date.getHours();
    }
    
    toString() { return "<native fn getHour>"; }
}

class GetMinuteFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getMinute requires a Date object");
        return date.getMinutes();
    }
    
    toString() { return "<native fn getMinute>"; }
}

class GetSecondFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getSecond requires a Date object");
        return date.getSeconds();
    }
    
    toString() { return "<native fn getSecond>"; }
}

class GetWeekdayFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const date = args[0];
        if (!(date instanceof Date)) throw new Error("getWeekday requires a Date object");
        return date.getDay(); // 0-6, Sunday = 0
    }
    
    toString() { return "<native fn getWeekday>"; }
}

class FormatDateFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const date = args[0];
        const format = args[1];
        
        if (!(date instanceof Date)) throw new Error("formatDate requires a Date object");
        if (typeof format !== 'string') throw new Error("Format must be a string");
        
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');
        const second = String(date.getSeconds()).padStart(2, '0');
        
        const weekdays = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
        const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                       'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        
        return format
            .replace(/YYYY/g, year)
            .replace(/MM/g, month)
            .replace(/DD/g, day)
            .replace(/HH/g, hour)
            .replace(/mm/g, minute)
            .replace(/ss/g, second)
            .replace(/WEEKDAY/g, weekdays[date.getDay()])
            .replace(/MONTH/g, months[date.getMonth()]);
    }
    
    toString() { return "<native fn formatDate>"; }
}

class AddDaysFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const date = args[0];
        const days = args[1];
        
        if (!(date instanceof Date)) throw new Error("addDays requires a Date object");
        if (typeof days !== 'number') throw new Error("Days must be a number");
        
        const newDate = new Date(date);
        newDate.setDate(newDate.getDate() + days);
        return newDate;
    }
    
    toString() { return "<native fn addDays>"; }
}

class AddMonthsFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const date = args[0];
        const months = args[1];
        
        if (!(date instanceof Date)) throw new Error("addMonths requires a Date object");
        if (typeof months !== 'number') throw new Error("Months must be a number");
        
        const newDate = new Date(date);
        newDate.setMonth(newDate.getMonth() + months);
        return newDate;
    }
    
    toString() { return "<native fn addMonths>"; }
}

class DaysBetweenFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const date1 = args[0];
        const date2 = args[1];
        
        if (!(date1 instanceof Date)) throw new Error("daysBetween requires Date objects");
        if (!(date2 instanceof Date)) throw new Error("daysBetween requires Date objects");
        
        const diffTime = Math.abs(date2 - date1);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }
    
    toString() { return "<native fn daysBetween>"; }
}

class IsLeapYearFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const year = args[0];
        if (typeof year !== 'number') throw new Error("isLeapYear requires a number");
        
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    }
    
    toString() { return "<native fn isLeapYear>"; }
}

// === CHARACTER FUNCTIONS ===

class CharCodeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("charCode requires a string");
        if (char.length === 0) throw new Error("charCode requires a non-empty string");
        
        return char.charCodeAt(0);
    }
    
    toString() { return "<native fn charCode>"; }
}

class CharFromCodeFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const code = args[0];
        if (typeof code !== 'number') throw new Error("charFromCode requires a number");
        if (code < 0 || code > 1114111) throw new Error("Character code out of valid range");
        
        return String.fromCharCode(code);
    }
    
    toString() { return "<native fn charFromCode>"; }
}

class IsAlphaFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("isAlpha requires a string");
        if (char.length === 0) return false;
        
        const code = char.charCodeAt(0);
        return (code >= 65 && code <= 90) || (code >= 97 && code <= 122) || 
               (code >= 192 && code <= 255); // Support accented characters
    }
    
    toString() { return "<native fn isAlpha>"; }
}

class IsDigitFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("isDigit requires a string");
        if (char.length === 0) return false;
        
        const code = char.charCodeAt(0);
        return code >= 48 && code <= 57; // 0-9
    }
    
    toString() { return "<native fn isDigit>"; }
}

class IsAlphaNumFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("isAlphaNum requires a string");
        if (char.length === 0) return false;
        
        const code = char.charCodeAt(0);
        return (code >= 48 && code <= 57) || // 0-9
               (code >= 65 && code <= 90) || // A-Z
               (code >= 97 && code <= 122) || // a-z
               (code >= 192 && code <= 255); // accented characters
    }
    
    toString() { return "<native fn isAlphaNum>"; }
}

class IsWhitespaceFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("isWhitespace requires a string");
        if (char.length === 0) return false;
        
        return /\s/.test(char);
    }
    
    toString() { return "<native fn isWhitespace>"; }
}

class IsUpperFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("isUpper requires a string");
        if (char.length === 0) return false;
        
        return char === char.toUpperCase() && char !== char.toLowerCase();
    }
    
    toString() { return "<native fn isUpper>"; }
}

class IsLowerFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const char = args[0];
        if (typeof char !== 'string') throw new Error("isLower requires a string");
        if (char.length === 0) return false;
        
        return char === char.toLowerCase() && char !== char.toUpperCase();
    }
    
    toString() { return "<native fn isLower>"; }
}

class CharCompareFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const char1 = args[0];
        const char2 = args[1];
        
        if (typeof char1 !== 'string') throw new Error("charCompare requires strings");
        if (typeof char2 !== 'string') throw new Error("charCompare requires strings");
        if (char1.length === 0 || char2.length === 0) throw new Error("charCompare requires non-empty strings");
        
        const code1 = char1.charCodeAt(0);
        const code2 = char2.charCodeAt(0);
        
        if (code1 < code2) return -1;
        if (code1 > code2) return 1;
        return 0;
    }
    
    toString() { return "<native fn charCompare>"; }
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
class TimeFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return new Date().toTimeString().split(' ')[0]; // HH:MM:SS format
    }
    
    toString() { return "<native fn time>"; }
}

class DateStringFunction extends QuasarCallable {
    arity() { return 0; }
    
    call(interpreter, args) {
        return new Date().toDateString(); // Returns date string like "Wed Oct 05 2011"
    }
    
    toString() { return "<native fn date>"; }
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

class ImportModuleFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const moduleName = args[0];
        if (typeof moduleName !== 'string') {
            throw new Error("import requires a module name");
        }
        
        try {
            const { moduleLoader } = require('../modules/module_loader');
            return moduleLoader.importModule(moduleName, interpreter);
        } catch (error) {
            throw new Error(`Failed to import module '${moduleName}': ${error.message}`);
        }
    }
    
    toString() { return "<native fn import>"; }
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

// Set functions
class SetFunction extends QuasarCallable {
    arity() { return -1; } // Variable arguments
    
    call(interpreter, args) {
        // Aceita qualquer número de argumentos
        return new QuasarSet(args || []);
    }
    
    toString() { return "<native fn Set>"; }
}

class SetAddFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const set = args[0];
        const element = args[1];
        if (!(set instanceof QuasarSet)) {
            throw new Error("First argument must be a Set");
        }
        set.add(element);
        return set;
    }
    
    toString() { return "<native fn set_add>"; }
}

class SetRemoveFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const set = args[0];
        const element = args[1];
        if (!(set instanceof QuasarSet)) {
            throw new Error("First argument must be a Set");
        }
        return set.remove(element);
    }
    
    toString() { return "<native fn set_remove>"; }
}

class SetHasFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const set = args[0];
        const element = args[1];
        if (!(set instanceof QuasarSet)) {
            throw new Error("First argument must be a Set");
        }
        return set.has(element);
    }
    
    toString() { return "<native fn set_has>"; }
}

class SetUnionFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const set1 = args[0];
        const set2 = args[1];
        if (!(set1 instanceof QuasarSet) || !(set2 instanceof QuasarSet)) {
            throw new Error("Both arguments must be Sets");
        }
        return set1.union(set2);
    }
    
    toString() { return "<native fn set_union>"; }
}

class SetIntersectionFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const set1 = args[0];
        const set2 = args[1];
        if (!(set1 instanceof QuasarSet) || !(set2 instanceof QuasarSet)) {
            throw new Error("Both arguments must be Sets");
        }
        return set1.intersection(set2);
    }
    
    toString() { return "<native fn set_intersection>"; }
}

class SetDifferenceFunction extends QuasarCallable {
    arity() { return 2; }
    
    call(interpreter, args) {
        const set1 = args[0];
        const set2 = args[1];
        if (!(set1 instanceof QuasarSet) || !(set2 instanceof QuasarSet)) {
            throw new Error("Both arguments must be Sets");
        }
        return set1.difference(set2);
    }
    
    toString() { return "<native fn set_difference>"; }
}

class SetToListFunction extends QuasarCallable {
    arity() { return 1; }
    
    call(interpreter, args) {
        const set = args[0];
        if (!(set instanceof QuasarSet)) {
            throw new Error("Argument must be a Set");
        }
        return set.toList();
    }
    
    toString() { return "<native fn set_to_list>"; }
}

// Export all standard library functions
const stdlib = new Map([
    // Basic functions
    ['length', new LengthFunction()],
    ['type', new TypeFunction()],
    ['has', new HasFunction()],
    ['hasattr', new HasAttrFunction()],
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
    ['log', new LogFunction()],
    ['log10', new Log10Function()],
    
    // String functions
    ['upper', new UpperFunction()],
    ['lower', new LowerFunction()],
    ['split', new SplitFunction()],
    ['find', new FindFunction()],
    ['join', new JoinFunction()],
    ['replace', new ReplaceFunction()],
    ['substring', new SubstringFunction()],
    ['charAt', new CharAtFunction()],
    ['indexOf', new IndexOfFunction()],
    ['trim', new TrimFunction()],
    ['startsWith', new StartsWithFunction()],
    ['endsWith', new EndsWithFunction()],
    ['padStart', new PadStartFunction()],
    ['padEnd', new PadEndFunction()],
    
    // List functions
    ['push', new PushFunction()],
    ['pop', new PopFunction()],
    ['append', new AppendFunction()],
    ['sort', new SortFunction()],
    ['reverse', new ReverseFunction()],
    
    // Set functions
    ['Set', new SetFunction()],
    ['set_add', new SetAddFunction()],
    ['set_remove', new SetRemoveFunction()],
    ['set_has', new SetHasFunction()],
    ['set_union', new SetUnionFunction()],
    ['set_intersection', new SetIntersectionFunction()],
    ['set_difference', new SetDifferenceFunction()],
    ['set_to_list', new SetToListFunction()],
    
    // Date and time functions
    ['now', new NowFunction()],
    ['Date', new DateFunction()],
    ['date', new DateStringFunction()],
    ['time', new TimeFunction()],
    ['getYear', new GetYearFunction()],
    ['getMonth', new GetMonthFunction()],
    ['getDay', new GetDayFunction()],
    ['getHour', new GetHourFunction()],
    ['getMinute', new GetMinuteFunction()],
    ['getSecond', new GetSecondFunction()],
    ['getWeekday', new GetWeekdayFunction()],
    ['formatDate', new FormatDateFunction()],
    ['addDays', new AddDaysFunction()],
    ['addMonths', new AddMonthsFunction()],
    ['daysBetween', new DaysBetweenFunction()],
    ['isLeapYear', new IsLeapYearFunction()],
    
    // Character functions
    ['charCode', new CharCodeFunction()],
    ['charFromCode', new CharFromCodeFunction()],
    ['isAlpha', new IsAlphaFunction()],
    ['isDigit', new IsDigitFunction()],
    ['isAlphaNum', new IsAlphaNumFunction()],
    ['isWhitespace', new IsWhitespaceFunction()],
    ['isUpper', new IsUpperFunction()],
    ['isLower', new IsLowerFunction()],
    ['charCompare', new CharCompareFunction()],
    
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
    ['find_files', new FindFilesFunction()],
    
    // Module system
    ['import', new ImportModuleFunction()]
]);

// ===== Functional Programming Extensions =====
class FPBase extends QuasarCallable {}

class MapFunctionFP extends FPBase { arity(){return 2;} call(interp,args){const lst=args[0];const fn=args[1];if(!(lst instanceof QuasarList)) throw new Error('map expects list'); if(!fn||typeof fn.call!=='function') throw new Error('map expects function'); const out=[]; for(let i=0;i<lst.elements.length;i++){ out.push(fn.call(interp,[lst.elements[i]])); } return new QuasarList(out);} toString(){return '<native fn map>';}}
class FilterFunctionFP extends FPBase { arity(){return 2;} call(interp,args){const lst=args[0];const fn=args[1];if(!(lst instanceof QuasarList)) throw new Error('filter expects list'); if(!fn||typeof fn.call!=='function') throw new Error('filter expects function'); const out=[]; for(let i=0;i<lst.elements.length;i++){ if(interp.isTruthy(fn.call(interp,[lst.elements[i]]))) out.push(lst.elements[i]); } return new QuasarList(out);} toString(){return '<native fn filter>';}}
class ReduceFunctionFP extends FPBase { arity(){return 3;} call(interp,args){const lst=args[0];const fn=args[1];let acc=args[2];if(!(lst instanceof QuasarList)) throw new Error('reduce expects list'); if(!fn||typeof fn.call!=='function') throw new Error('reduce expects function'); for(let i=0;i<lst.elements.length;i++){ acc=fn.call(interp,[acc,lst.elements[i]]);} return acc;} toString(){return '<native fn reduce>';}}
class PipeFunctionFP extends FPBase { arity(){return -1;} call(interp,args){const fns=args; fns.forEach(f=>{if(!f||typeof f.call!=='function') throw new Error('pipe expects functions');}); return new (class extends FPBase{arity(){return 1;} call(ip,a){let v=a[0]; for(const f of fns){ v=f.call(ip,[v]); } return v;} toString(){return '<pipe fn>';}})(); } toString(){return '<native fn pipe>';}}
class ComposeFunctionFP extends FPBase { arity(){return -1;} call(interp,args){const fns=args; fns.forEach(f=>{if(!f||typeof f.call!=='function') throw new Error('compose expects functions');}); return new (class extends FPBase{arity(){return 1;} call(ip,a){let v=a[0]; for(let i=fns.length-1;i>=0;i--){ v=fns[i].call(ip,[v]); } return v;} toString(){return '<compose fn>';}})(); } toString(){return '<native fn compose>';}}
class CurryFunctionFP extends FPBase { arity(){return 1;} call(interp,args){const fn=args[0]; if(!fn||typeof fn.call!=='function') throw new Error('curry expects function'); const target=fn.arity()===-1?(fn.declaration?.params?.length||1):fn.arity(); const build=(col)=> new (class extends FPBase{arity(){return 1;} call(ip,a){const all=[...col,...a]; if(all.length>=target){ return fn.call(ip,all);} return build(all);} toString(){return '<curried fn>';}})(); return build([]);} toString(){return '<native fn curry>';}}
class PartialFunctionFP extends FPBase { arity(){return -1;} call(interp,args){if(args.length===0) throw new Error('partial expects function'); const fn=args[0]; const preset=args.slice(1); if(!fn||typeof fn.call!=='function') throw new Error('partial expects function'); return new (class extends FPBase{arity(){return -1;} call(ip,a){ return fn.call(ip,[...preset,...a]); } toString(){return '<partial fn>';}})(); } toString(){return '<native fn partial>';}}
class LazyFunctionFP extends FPBase { arity(){return 1;} call(interp,args){const fn=args[0]; if(!fn||typeof fn.call!=='function') throw new Error('lazy expects function'); let done=false; let cache=null; return { force(){ if(!done){ cache=fn.call(interp,[]); done=true;} return cache;}, toString(){return '<lazy>';}};} toString(){return '<native fn lazy>';}}
class MemoizeFunctionFP extends FPBase { arity(){return 1;} call(interp,args){const fn=args[0]; if(!fn||typeof fn.call!=='function') throw new Error('memoize expects function'); const store=new Map(); return new (class extends FPBase{arity(){return fn.arity();} call(ip,a){const k=JSON.stringify(a); if(store.has(k)) return store.get(k); const r=fn.call(ip,a); store.set(k,r); return r;} toString(){return '<memoized fn>';}})(); } toString(){return '<native fn memoize>';}}
class ImmutableFunctionFP extends FPBase { 
    arity(){return 1;}
    call(ip,args){
        const v=args[0];
        let list;
        if(v instanceof QuasarList) list=new QuasarList([...v.elements]);
        else if(Array.isArray(v)) list=new QuasarList([...v]);
        else list=new QuasarList([]);
        // Wrapper que expõe .value (lista interna imutável) e operações que retornam novos wrappers
                const wrap=(ql)=>({
                    value: ql,
                    map: {
                        arity(){return 1;},
                        call(innerIp,args){ const fn=args[0]; if(!fn||typeof fn.call!=='function') throw new Error('immutable.map expects function'); const out=[]; for(const el of ql.elements){ out.push(fn.call(innerIp,[el])); } return wrap(new QuasarList(out)); },
                        toString(){return '<immutable.map>'}
                    },
                    filter: {
                        arity(){return 1;},
                        call(innerIp,args){ const fn=args[0]; if(!fn||typeof fn.call!=='function') throw new Error('immutable.filter expects function'); const out=[]; for(const el of ql.elements){ if(innerIp.isTruthy(fn.call(innerIp,[el]))) out.push(el); } return wrap(new QuasarList(out)); },
                        toString(){return '<immutable.filter>'}
                    },
                    toString(){return 'Immutable'+ql.toString();}
                });
        return wrap(list);
    }
    toString(){return '<native fn immutable>';} 
}
class ImmutableMapFunctionFP extends FPBase { 
    arity(){return -1;}
    call(ip,args){ 
        if(args.length%2!==0) throw new Error('immutable_map expects key/value pairs'); 
        const pairs=[]; 
        for(let i=0;i<args.length;i+=2){ pairs.push({key:args[i], value:args[i+1]}); } 
        const dict=new QuasarDict(pairs);
        const wrapper={
            _dict: dict,
            toObject(){ return dict.toObject(); },
            get(key){ return dict.get(key); },
            has(key){ return dict.has(key); },
            toString(){ return 'ImmutableMap'+dict.toString(); }
        };
        return wrapper;
    }
    toString(){return '<native fn immutable_map>';}
}
class MaybeFunctionFP extends FPBase { arity(){return 1;} call(ip,args){ const value=args[0]; const isNothing=(value===null||value===undefined||value==='space'); const self={ _value:value,_nothing:isNothing,map(f){ if(self._nothing) return self; const nv=f.call? f.call(ip,[self._value]):f(self._value); return stdlib.get('maybe').call(ip,[nv]);}, getOrElse(d){return self._nothing? d : self._value;}, toString(){return self._nothing?'Maybe(Nothing)':'Maybe('+self._value+')';}}; return self;} toString(){return '<native fn maybe>';}}

stdlib.set('map', new MapFunctionFP());
stdlib.set('filter', new FilterFunctionFP());
stdlib.set('reduce', new ReduceFunctionFP());
stdlib.set('pipe', new PipeFunctionFP());
stdlib.set('compose', new ComposeFunctionFP());
stdlib.set('curry', new CurryFunctionFP());
stdlib.set('partial', new PartialFunctionFP());
stdlib.set('lazy', new LazyFunctionFP());
stdlib.set('memoize', new MemoizeFunctionFP());
stdlib.set('immutable', new ImmutableFunctionFP());
stdlib.set('immutable_map', new ImmutableMapFunctionFP());
stdlib.set('maybe', new MaybeFunctionFP());

module.exports = stdlib;
