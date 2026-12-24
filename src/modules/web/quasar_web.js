/**
 * QuasarWeb - Framework Web para Linguagem Quasar
 * Inspirado no Flask, mas nativo para Quasar
 */

const http = require('http');
const url = require('url');
const { QuasarCallable } = require('../../runtime/runtime');

// === CLASSE PRINCIPAL DO FRAMEWORK ===
class QuasarWebApp {
    constructor() {
        this.routes = new Map();
        this.middleware = [];
        this.server = null;
        this.port = 3000;
        this.host = 'localhost';
        this.static_folder = 'static';
        this.template_folder = 'templates';
        this.config = new Map();
    }

    // Adicionar rota
    route(path, methods = ['GET']) {
        return (handler) => {
            methods.forEach(method => {
                const key = `${method.toUpperCase()}:${path}`;
                this.routes.set(key, handler);
            });
        };
    }

    // Métodos HTTP específicos
    get(path, handler) {
        const key = `GET:${path}`;
        this.routes.set(key, handler);
    }

    post(path, handler) {
        const key = `POST:${path}`;
        this.routes.set(key, handler);
    }

    put(path, handler) {
        const key = `PUT:${path}`;
        this.routes.set(key, handler);
    }

    delete(path, handler) {
        const key = `DELETE:${path}`;
        this.routes.set(key, handler);
    }

    // Middleware
    use(middleware) {
        this.middleware.push(middleware);
    }

    // Configuração
    configure(key, value) {
        this.config.set(key, value);
    }

    // Processar requisição
    async handleRequest(req, res) {
        try {
            // Parse da URL
            const parsedUrl = url.parse(req.url, true);
            const pathname = parsedUrl.pathname;
            const query = parsedUrl.query;

            // Criar objeto de request
            const request = {
                method: req.method,
                url: req.url,
                path: pathname,
                query: query,
                headers: req.headers,
                body: null
            };

            // Ler body para POST/PUT
            if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
                request.body = await this.readBody(req);
                
                // Parse JSON se content-type for application/json
                const contentType = req.headers['content-type'] || '';
                if (contentType.includes('application/json')) {
                    try {
                        request.json = JSON.parse(request.body);
                    } catch (e) {
                        request.json = null;
                    }
                }
            }

            // Criar objeto de response
            const response = {
                statusCode: 200,
                headers: {},
                body: null,
                json: (data) => {
                    response.headers['Content-Type'] = 'application/json';
                    response.body = JSON.stringify(data);
                    return response;
                },
                text: (data) => {
                    response.headers['Content-Type'] = 'text/plain';
                    response.body = data;
                    return response;
                },
                html: (data) => {
                    response.headers['Content-Type'] = 'text/html';
                    response.body = data;
                    return response;
                },
                status: (code) => {
                    response.statusCode = code;
                    return response;
                },
                header: (key, value) => {
                    response.headers[key] = value;
                    return response;
                }
            };

            // Executar middleware
            for (const mw of this.middleware) {
                await mw(request, response);
            }

            // Buscar handler da rota
            const routeKey = `${req.method}:${pathname}`;
            let handler = this.routes.get(routeKey);

            // Se não encontrar rota exata, tentar rota com parâmetros
            if (!handler) {
                handler = this.findParameterizedRoute(req.method, pathname, request);
            }

            if (handler) {
                // Executar handler
                await handler(request, response);
            } else {
                // 404 - Not Found
                response.statusCode = 404;
                response.body = 'Not Found';
                response.headers['Content-Type'] = 'text/plain';
            }

            // Enviar response
            res.writeHead(response.statusCode, response.headers);
            res.end(response.body || '');

        } catch (error) {
            // Erro 500
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end(`Internal Server Error: ${error.message}`);
        }
    }

    // Buscar rota com parâmetros
    findParameterizedRoute(method, pathname, request) {
        for (const [key, handler] of this.routes) {
            const [routeMethod, routePath] = key.split(':');
            
            if (routeMethod === method) {
                const params = this.matchRoute(routePath, pathname);
                if (params !== null) {
                    request.params = params;
                    return handler;
                }
            }
        }
        return null;
    }

    // Match de rota com parâmetros
    matchRoute(routePath, pathname) {
        const routeParts = routePath.split('/').filter(part => part);
        const pathParts = pathname.split('/').filter(part => part);
        
        if (routeParts.length !== pathParts.length) {
            return null;
        }

        const params = {};
        
        for (let i = 0; i < routeParts.length; i++) {
            const routePart = routeParts[i];
            const pathPart = pathParts[i];
            
            if (routePart.startsWith('<') && routePart.endsWith('>')) {
                // Parâmetro dinâmico
                const paramName = routePart.slice(1, -1);
                params[paramName] = pathPart;
            } else if (routePart !== pathPart) {
                return null;
            }
        }
        
        return params;
    }

    // Ler body da requisição
    readBody(req) {
        return new Promise((resolve, reject) => {
            let body = '';
            req.on('data', chunk => {
                body += chunk.toString();
            });
            req.on('end', () => {
                resolve(body);
            });
            req.on('error', reject);
        });
    }

    // Iniciar servidor
    run(port = 3000, host = 'localhost', callback = null) {
        this.port = port;
        this.host = host;

        this.server = http.createServer((req, res) => {
            this.handleRequest(req, res);
        });

        this.server.listen(port, host, () => {
            console.log(`QuasarWeb server running at http://${host}:${port}/`);
            if (callback) callback();
        });

        return this.server;
    }

    // Parar servidor
    stop() {
        if (this.server) {
            this.server.close();
            this.server = null;
        }
    }
}

// === FUNÇÕES PARA QUASAR ===

class QuasarWebCreateAppFunction extends QuasarCallable {
    arity() { return 0; }
    call(interpreter, args) {
        return new QuasarWebApp();
    }
    toString() { return "<native fn quasarWebCreateApp>"; }
}

class QuasarWebRunFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const app = args[0];
        const port = args[1] || 3000;
        const host = args[2] || 'localhost';
        
        if (!(app instanceof QuasarWebApp)) {
            throw new Error("First argument must be a QuasarWeb app instance");
        }
        
        return app.run(port, host);
    }
    toString() { return "<native fn quasarWebRun>"; }
}

class QuasarWebRouteFunction extends QuasarCallable {
    arity() { return 3; }
    call(interpreter, args) {
        const app = args[0];
        const path = args[1];
        const handler = args[2];
        
        if (!(app instanceof QuasarWebApp)) {
            throw new Error("First argument must be a QuasarWeb app instance");
        }
        
        app.get(path, async (req, res) => {
            // Executar função Quasar
            const result = await interpreter.call(handler, [req, res]);
            
            // Se não retornou response, converter
            if (!res.body) {
                if (typeof result === 'string') {
                    res.text(result);
                } else if (typeof result === 'object') {
                    res.json(result);
                } else {
                    res.text(String(result));
                }
            }
        });
        
        return null;
    }
    toString() { return "<native fn quasarWebRoute>"; }
}

class QuasarWebGetFunction extends QuasarCallable {
    arity() { return 3; }
    call(interpreter, args) {
        const app = args[0];
        const path = args[1];
        const handler = args[2];
        
        app.get(path, async (req, res) => {
            const result = await interpreter.call(handler, [req, res]);
            if (!res.body) {
                if (typeof result === 'string') {
                    res.text(result);
                } else if (typeof result === 'object') {
                    res.json(result);
                } else {
                    res.text(String(result));
                }
            }
        });
        
        return null;
    }
    toString() { return "<native fn quasarWebGet>"; }
}

class QuasarWebPostFunction extends QuasarCallable {
    arity() { return 3; }
    call(interpreter, args) {
        const app = args[0];
        const path = args[1];
        const handler = args[2];
        
        app.post(path, async (req, res) => {
            const result = await interpreter.call(handler, [req, res]);
            if (!res.body) {
                if (typeof result === 'string') {
                    res.text(result);
                } else if (typeof result === 'object') {
                    res.json(result);
                } else {
                    res.text(String(result));
                }
            }
        });
        
        return null;
    }
    toString() { return "<native fn quasarWebPost>"; }
}

module.exports = {
    QuasarWebApp,
    name: 'web',
    version: '1.0.0',
    description: 'Web framework for Quasar language',
    
    functions: {
        'webCreateApp': QuasarWebCreateAppFunction,
        'webRun': QuasarWebRunFunction,
        'webRoute': QuasarWebRouteFunction,
        'webGet': QuasarWebGetFunction,
        'webPost': QuasarWebPostFunction
    }
};