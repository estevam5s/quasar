/**
 * Quasar Authentication Module
 * Biblioteca de autenticação JWT e OAuth2 para a linguagem Quasar
 */

const crypto = require('crypto');
const { QuasarCallable } = require('../../runtime/runtime');

// === JWT IMPLEMENTATION ===
class QuasarJWT {
    static encode(payload, secret, algorithm = 'HS256') {
        const header = {
            alg: algorithm,
            typ: 'JWT'
        };

        const encodedHeader = this.base64UrlEncode(JSON.stringify(header));
        const encodedPayload = this.base64UrlEncode(JSON.stringify(payload));
        
        const data = `${encodedHeader}.${encodedPayload}`;
        const signature = this.sign(data, secret, algorithm);
        
        return `${data}.${signature}`;
    }

    static decode(token, secret, verify = true) {
        const parts = token.split('.');
        if (parts.length !== 3) {
            throw new Error('Invalid JWT token format');
        }

        const [encodedHeader, encodedPayload, signature] = parts;
        
        let header, payload;
        try {
            header = JSON.parse(this.base64UrlDecode(encodedHeader));
            payload = JSON.parse(this.base64UrlDecode(encodedPayload));
        } catch (error) {
            throw new Error('Invalid JWT token encoding');
        }

        if (verify) {
            const data = `${encodedHeader}.${encodedPayload}`;
            const expectedSignature = this.sign(data, secret, header.alg);
            
            if (signature !== expectedSignature) {
                throw new Error('Invalid JWT signature');
            }

            // Check expiration
            if (payload.exp && Date.now() >= payload.exp * 1000) {
                throw new Error('JWT token expired');
            }

            // Check not before
            if (payload.nbf && Date.now() < payload.nbf * 1000) {
                throw new Error('JWT token not yet valid');
            }
        }

        return {
            header: header,
            payload: payload,
            signature: signature
        };
    }

    static sign(data, secret, algorithm = 'HS256') {
        switch (algorithm) {
            case 'HS256':
                return this.base64UrlEncode(
                    crypto.createHmac('sha256', secret).update(data).digest()
                );
            case 'HS384':
                return this.base64UrlEncode(
                    crypto.createHmac('sha384', secret).update(data).digest()
                );
            case 'HS512':
                return this.base64UrlEncode(
                    crypto.createHmac('sha512', secret).update(data).digest()
                );
            default:
                throw new Error(`Unsupported algorithm: ${algorithm}`);
        }
    }

    static base64UrlEncode(data) {
        if (typeof data === 'string') {
            data = Buffer.from(data, 'utf8');
        }
        return data.toString('base64')
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=/g, '');
    }

    static base64UrlDecode(data) {
        data = data.replace(/-/g, '+').replace(/_/g, '/');
        while (data.length % 4) {
            data += '=';
        }
        return Buffer.from(data, 'base64').toString('utf8');
    }
}

// === PASSWORD HASHING ===
class QuasarPasswordHash {
    static hash(password, saltRounds = 10) {
        const salt = crypto.randomBytes(16).toString('hex');
        const hash = crypto.pbkdf2Sync(password, salt, saltRounds * 1000, 64, 'sha512').toString('hex');
        return `${salt}:${hash}`;
    }

    static verify(password, hashedPassword) {
        const [salt, hash] = hashedPassword.split(':');
        if (!salt || !hash) {
            return false;
        }
        
        const verifyHash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
        return hash === verifyHash;
    }
}

// === OAUTH2 HELPER ===
class QuasarOAuth2 {
    constructor(config) {
        this.clientId = config.clientId;
        this.clientSecret = config.clientSecret;
        this.redirectUri = config.redirectUri;
        this.authUrl = config.authUrl;
        this.tokenUrl = config.tokenUrl;
        this.scope = config.scope || '';
    }

    getAuthUrl(state = null) {
        const params = new URLSearchParams({
            response_type: 'code',
            client_id: this.clientId,
            redirect_uri: this.redirectUri,
            scope: this.scope
        });

        if (state) {
            params.set('state', state);
        }

        return `${this.authUrl}?${params.toString()}`;
    }

    async exchangeCodeForToken(code, state = null) {
        const params = new URLSearchParams({
            grant_type: 'authorization_code',
            client_id: this.clientId,
            client_secret: this.clientSecret,
            redirect_uri: this.redirectUri,
            code: code
        });

        // This would need to be implemented with actual HTTP client
        // For now, return a mock response
        return {
            access_token: 'mock_access_token',
            token_type: 'Bearer',
            expires_in: 3600,
            refresh_token: 'mock_refresh_token',
            scope: this.scope
        };
    }

    async refreshToken(refreshToken) {
        const params = new URLSearchParams({
            grant_type: 'refresh_token',
            client_id: this.clientId,
            client_secret: this.clientSecret,
            refresh_token: refreshToken
        });

        // Mock implementation
        return {
            access_token: 'new_mock_access_token',
            token_type: 'Bearer',
            expires_in: 3600,
            scope: this.scope
        };
    }
}

// === FUNÇÕES PARA QUASAR ===

class JwtEncodeFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const payload = args[0];
        const secret = args[1];
        const algorithm = args[2] || 'HS256';
        
        if (!payload || !secret) {
            throw new Error("jwtEncode() requires payload and secret");
        }
        
        // Add timestamp if not present
        if (typeof payload === 'object' && !payload.iat) {
            payload.iat = Math.floor(Date.now() / 1000);
        }
        
        return QuasarJWT.encode(payload, secret, algorithm);
    }
    toString() { return "<native fn jwtEncode>"; }
}

class JwtDecodeFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const token = args[0];
        const secret = args[1];
        const verify = args[2] !== false; // Default to true
        
        if (!token) {
            throw new Error("jwtDecode() requires token");
        }
        
        return QuasarJWT.decode(token, secret, verify);
    }
    toString() { return "<native fn jwtDecode>"; }
}

class PasswordHashFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const password = args[0];
        const saltRounds = args[1] || 10;
        
        if (!password) {
            throw new Error("passwordHash() requires password");
        }
        
        return QuasarPasswordHash.hash(password, saltRounds);
    }
    toString() { return "<native fn passwordHash>"; }
}

class PasswordVerifyFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const password = args[0];
        const hashedPassword = args[1];
        
        if (!password || !hashedPassword) {
            throw new Error("passwordVerify() requires password and hashedPassword");
        }
        
        return QuasarPasswordHash.verify(password, hashedPassword);
    }
    toString() { return "<native fn passwordVerify>"; }
}

class OAuth2CreateFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const config = args[0];
        
        if (!config || typeof config !== 'object') {
            throw new Error("oauth2Create() requires config object");
        }
        
        return new QuasarOAuth2(config);
    }
    toString() { return "<native fn oauth2Create>"; }
}

class OAuth2GetAuthUrlFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const oauth2 = args[0];
        const state = args[1] || null;
        
        if (!(oauth2 instanceof QuasarOAuth2)) {
            throw new Error("First argument must be OAuth2 instance");
        }
        
        return oauth2.getAuthUrl(state);
    }
    toString() { return "<native fn oauth2GetAuthUrl>"; }
}

class GenerateSecretFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const length = args[0] || 32;
        
        return crypto.randomBytes(length).toString('hex');
    }
    toString() { return "<native fn generateSecret>"; }
}

module.exports = {
    name: 'auth',
    version: '1.0.0',
    description: 'Authentication library with JWT and OAuth2 support for Quasar',
    
    functions: {
        'jwtEncode': JwtEncodeFunction,
        'jwtDecode': JwtDecodeFunction,
        'passwordHash': PasswordHashFunction,
        'passwordVerify': PasswordVerifyFunction,
        'oauth2Create': OAuth2CreateFunction,
        'oauth2GetAuthUrl': OAuth2GetAuthUrlFunction,
        'generateSecret': GenerateSecretFunction
    },
    
    classes: {
        JWT: QuasarJWT,
        PasswordHash: QuasarPasswordHash,
        OAuth2: QuasarOAuth2
    }
};