/**
 * Quasar HTTP Client Module
 * Cliente HTTP completo para APIs e integrações
 */

const http = require('http');
const https = require('https');
const url = require('url');
const { QuasarCallable } = require('../../runtime/runtime');

class QuasarHttpClient {
    constructor(options = {}) {
        this.baseURL = options.baseURL || '';
        this.timeout = options.timeout || 30000;
        this.headers = options.headers || {};
        this.interceptors = {
            request: [],
            response: []
        };
    }

    async request(config) {
        // Apply request interceptors
        for (const interceptor of this.interceptors.request) {
            config = await interceptor(config);
        }

        return new Promise((resolve, reject) => {
            const fullUrl = this.baseURL + config.url;
            const parsedUrl = url.parse(fullUrl);
            
            const options = {
                hostname: parsedUrl.hostname,
                port: parsedUrl.port || (parsedUrl.protocol === 'https:' ? 443 : 80),
                path: parsedUrl.path,
                method: config.method.toUpperCase(),
                headers: {
                    ...this.headers,
                    ...config.headers
                }
            };

            // Add content-length for POST/PUT requests
            if (config.data) {
                const data = typeof config.data === 'string' ? config.data : JSON.stringify(config.data);
                options.headers['Content-Length'] = Buffer.byteLength(data);
                
                if (!options.headers['Content-Type']) {
                    options.headers['Content-Type'] = 'application/json';
                }
            }

            const client = parsedUrl.protocol === 'https:' ? https : http;
            
            const req = client.request(options, (res) => {
                let responseData = '';
                
                res.on('data', (chunk) => {
                    responseData += chunk;
                });
                
                res.on('end', async () => {
                    let parsedData = responseData;
                    
                    // Try to parse JSON
                    const contentType = res.headers['content-type'] || '';
                    if (contentType.includes('application/json')) {
                        try {
                            parsedData = JSON.parse(responseData);
                        } catch (e) {
                            // Keep as string if not valid JSON
                        }
                    }
                    
                    const response = {
                        data: parsedData,
                        status: res.statusCode,
                        statusText: res.statusMessage,
                        headers: res.headers,
                        config: config
                    };

                    // Apply response interceptors
                    let finalResponse = response;
                    for (const interceptor of this.interceptors.response) {
                        finalResponse = await interceptor(finalResponse);
                    }

                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve(finalResponse);
                    } else {
                        reject(new Error(`HTTP ${res.statusCode}: ${res.statusMessage}`));
                    }
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            req.on('timeout', () => {
                req.destroy();
                reject(new Error('Request timeout'));
            });

            req.setTimeout(this.timeout);

            // Send data for POST/PUT requests
            if (config.data) {
                const data = typeof config.data === 'string' ? config.data : JSON.stringify(config.data);
                req.write(data);
            }

            req.end();
        });
    }

    async get(url, config = {}) {
        return this.request({ ...config, method: 'GET', url });
    }

    async post(url, data, config = {}) {
        return this.request({ ...config, method: 'POST', url, data });
    }

    async put(url, data, config = {}) {
        return this.request({ ...config, method: 'PUT', url, data });
    }

    async delete(url, config = {}) {
        return this.request({ ...config, method: 'DELETE', url });
    }

    async patch(url, data, config = {}) {
        return this.request({ ...config, method: 'PATCH', url, data });
    }

    addRequestInterceptor(interceptor) {
        this.interceptors.request.push(interceptor);
    }

    addResponseInterceptor(interceptor) {
        this.interceptors.response.push(interceptor);
    }
}

// === FUNÇÕES PARA QUASAR ===

class HttpCreateClientFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const options = args[0] || {};
        return new QuasarHttpClient(options);
    }
    toString() { return "<native fn httpCreateClient>"; }
}

class HttpGetFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const url = args[0];
        const config = args[1] || {};
        
        const client = new QuasarHttpClient();
        return client.get(url, config);
    }
    toString() { return "<native fn httpGet>"; }
}

class HttpPostFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const url = args[0];
        const data = args[1];
        const config = args[2] || {};
        
        const client = new QuasarHttpClient();
        return client.post(url, data, config);
    }
    toString() { return "<native fn httpPost>"; }
}

class HttpPutFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const url = args[0];
        const data = args[1];
        const config = args[2] || {};
        
        const client = new QuasarHttpClient();
        return client.put(url, data, config);
    }
    toString() { return "<native fn httpPut>"; }
}

class HttpDeleteFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const url = args[0];
        const config = args[1] || {};
        
        const client = new QuasarHttpClient();
        return client.delete(url, config);
    }
    toString() { return "<native fn httpDelete>"; }
}

module.exports = {
    name: 'http',
    version: '1.0.0',
    description: 'HTTP client library for Quasar',
    
    functions: {
        'httpCreateClient': HttpCreateClientFunction,
        'httpGet': HttpGetFunction,
        'httpPost': HttpPostFunction,
        'httpPut': HttpPutFunction,
        'httpDelete': HttpDeleteFunction
    },
    
    classes: {
        HttpClient: QuasarHttpClient
    }
};