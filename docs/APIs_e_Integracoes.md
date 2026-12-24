# 📌 APIs e Integrações - Quasar Language

## Sumário

- [1. Introdução a APIs](#1-introdução-a-apis)
- [2. QuasarWeb Framework](#2-quasarweb-framework)
- [3. Consumo de APIs Externas](#3-consumo-de-apis-externas)
- [4. Formatos de Dados (JSON, XML, YAML)](#4-formatos-de-dados)
- [5. Autenticação (JWT, OAuth2)](#5-autenticação)
- [6. WebSockets e Comunicação em Tempo Real](#6-websockets)
- [7. HTTP Client Avançado](#7-http-client-avançado)
- [8. Exemplos Práticos](#8-exemplos-práticos)
- [9. Melhores Práticas](#9-melhores-práticas)
- [10. Referência de APIs](#10-referência-de-apis)

---

## 1. Introdução a APIs

### O que são APIs?

APIs (Application Programming Interfaces) são interfaces que permitem a comunicação entre diferentes sistemas e aplicações. Na linguagem Quasar, oferecemos suporte completo para criação e consumo de APIs modernas.

### Tipos de APIs Suportadas

- **REST APIs** - Arquitetura baseada em HTTP
- **GraphQL** - Query language para APIs
- **WebSockets** - Comunicação em tempo real
- **gRPC** - High-performance RPC framework

### Protocolos e Formatos

- **HTTP/HTTPS** - Protocolo de transporte principal
- **JSON** - Formato de dados padrão
- **XML** - Suporte completo para dados estruturados
- **YAML** - Configurações e dados legíveis

---

## 2. QuasarWeb Framework

### Visão Geral

O QuasarWeb é o framework web nativo da linguagem Quasar, inspirado no Flask (Python) e Express.js (Node.js), mas otimizado para a sintaxe cósmica do Quasar.

### Instalação e Configuração

```quasar
import web

# Criar aplicação
star app = webCreateApp()

# Configurar porta e host
star config = {
    "port": 3000,
    "host": "localhost",
    "debug": energy
}
```

### Criando sua Primeira API

```quasar
# Rota básica
webGet(app, "/", orbit(req, res):
    res.json({
        "message": "Bem-vindo à API Quasar!",
        "version": "1.0.0"
    })
)

# Iniciar servidor
webRun(app, config.port, config.host)
```

### Rotas Dinâmicas

```quasar
# Rota com parâmetros
webGet(app, "/user/<id>", orbit(req, res):
    star userId = req.params["id"]
    star user = getUserById(userId)
    
    nebula user:
        res.json(user)
    comet:
        res.status(404).json({"error": "User not found"})
)

# Rota com query parameters
webGet(app, "/search", orbit(req, res):
    star query = req.query["q"]
    star results = searchUsers(query)
    res.json({"results": results})
)
```

### Middleware e Interceptors

```quasar
# Middleware de logging
orbit logMiddleware(req, res, next):
    emit "Request:", req.method, req.url
    next()

# Middleware de autenticação
orbit authMiddleware(req, res, next):
    star token = req.headers["authorization"]
    
    nebula not token:
        res.status(401).json({"error": "Token required"})
        warp
    
    star user = verifyToken(token)
    req.user = user
    next()

# Usar middleware
app.use(logMiddleware)
app.use(authMiddleware)
```

### CRUD Completo

```quasar
# Lista de usuários
star users = []

# CREATE - Criar usuário
webPost(app, "/users", orbit(req, res):
    star userData = req.json
    
    # Validação
    nebula not userData or not "name" in userData:
        res.status(400).json({"error": "Name is required"})
        warp
    
    # Criar usuário
    star newUser = {
        "id": users.length + 1,
        "name": userData["name"],
        "email": userData["email"],
        "created_at": getCurrentTimestamp()
    }
    
    users.append(newUser)
    res.status(201).json(newUser)
)

# READ - Listar usuários
webGet(app, "/users", orbit(req, res):
    star page = req.query["page"] or 1
    star limit = req.query["limit"] or 10
    
    star paginatedUsers = paginate(users, page, limit)
    
    res.json({
        "users": paginatedUsers,
        "total": users.length,
        "page": page,
        "limit": limit
    })
)

# UPDATE - Atualizar usuário
webPut(app, "/users/<id>", orbit(req, res):
    star userId = req.params["id"]
    star userData = req.json
    
    star userIndex = findUserIndex(userId)
    nebula userIndex == -1:
        res.status(404).json({"error": "User not found"})
        warp
    
    users[userIndex] = {...users[userIndex], ...userData}
    res.json(users[userIndex])
)

# DELETE - Remover usuário
webDelete(app, "/users/<id>", orbit(req, res):
    star userId = req.params["id"]
    
    star userIndex = findUserIndex(userId)
    nebula userIndex == -1:
        res.status(404).json({"error": "User not found"})
        warp
    
    users.remove(userIndex)
    res.status(204).send()
)
```

---

## 3. Consumo de APIs Externas

### HTTP Client Básico

```quasar
import http

# GET request simples
star response = httpGet("https://api.github.com/users/octocat")
emit "Status:", response.status
emit "Data:", response.data

# POST request com dados
star userData = {
    "name": "João Silva",
    "email": "joao@example.com"
}

star createResponse = httpPost(
    "https://api.example.com/users",
    userData,
    {"headers": {"Authorization": "Bearer " + token}}
)
```

### Cliente HTTP Avançado

```quasar
# Criar cliente com configurações
star client = httpCreateClient({
    "baseURL": "https://api.example.com",
    "timeout": 10000,
    "headers": {
        "User-Agent": "QuasarApp/1.0",
        "Accept": "application/json"
    }
})

# Interceptores de request
client.addRequestInterceptor(orbit(config):
    config.headers["X-Request-ID"] = generateRequestId()
    warp config
)

# Interceptores de response
client.addResponseInterceptor(orbit(response):
    emit "Response received:", response.status
    warp response
)

# Usar cliente
star users = client.get("/users")
star newUser = client.post("/users", userData)
```

### Tratamento de Erros

```quasar
orbit makeApiCall():
    nova:
        star response = httpGet("https://api.example.com/data")
        warp response.data
    eclipse HttpError as error:
        nebula error.status == 404:
            emit "Resource not found"
        comet nebula error.status >= 500:
            emit "Server error:", error.message
        comet:
            emit "Client error:", error.message
        warp space
    eclipse ConnectionError as error:
        emit "Connection failed:", error
        warp space
```

---

## 4. Formatos de Dados

### JSON (JavaScript Object Notation)

```quasar
import json

# Parsing JSON
star jsonString = '{"name": "Quasar", "version": "1.0.0"}'
star data = jsonParse(jsonString)

# Serializar para JSON
star obj = {"message": "Hello", "timestamp": getCurrentTime()}
star json = jsonStringify(obj, 2)  # Com indentação

# Validar JSON
star isValid = jsonValidate(jsonString)

# Query JSON (JSONPath-like)
star name = jsonQuery(data, "name")
star nested = jsonQuery(data, "config.database.host")

# Merge de objetos JSON
star merged = jsonMerge(obj1, obj2)
```

### XML (eXtensible Markup Language)

```quasar
import xml

# Parse XML
star xmlString = `
<book id="123">
    <title>Quasar Programming</title>
    <author>
        <name>Ana Costa</name>
        <email>ana@quasar.dev</email>
    </author>
    <year>2024</year>
</book>`

star xmlDoc = xmlParse(xmlString)

# Acessar elementos
star title = xmlQuery(xmlDoc, "title").text
star bookId = xmlDoc.attributes["id"]
star authorName = xmlQuery(xmlDoc, "author.name").text

# Serializar XML
star dataObj = {
    "tag": "product",
    "attributes": {"id": "P001"},
    "children": [
        {"tag": "name", "text": "Smartphone"},
        {"tag": "price", "text": "999.99"}
    ]
}

star xml = xmlStringify(dataObj)
```

### YAML (YAML Ain't Markup Language)

```quasar
import yaml

# Parse YAML
star yamlString = `
server:
  host: localhost
  port: 3000
  ssl: true
  
database:
  type: postgresql
  host: localhost
  port: 5432
  
features:
  - authentication
  - websockets
  - file_upload`

star config = yamlParse(yamlString)

# Acessar dados
star serverHost = config["server"]["host"]
star features = config["features"]

# Serializar YAML
star configObj = {
    "app": {"name": "QuasarApp", "version": "1.0.0"},
    "debug": energy
}

star yaml = yamlStringify(configObj)
```

---

## 5. Autenticação

### JWT (JSON Web Tokens)

```quasar
import auth

# Gerar secret seguro
star secret = generateSecret(64)

# Criar payload JWT
star payload = {
    "user_id": 123,
    "username": "quasar_user",
    "role": "admin",
    "exp": getCurrentTimestamp() + 3600  # Expira em 1 hora
}

# Encode JWT
star token = jwtEncode(payload, secret)

# Decode JWT
star decoded = jwtDecode(token, secret)
star userId = decoded.payload.user_id

# Middleware JWT
orbit jwtMiddleware(req, res, next):
    star authHeader = req.headers["authorization"]
    
    nebula not authHeader:
        res.status(401).json({"error": "Authorization required"})
        warp
    
    star token = authHeader.replace("Bearer ", "")
    
    nova:
        star decoded = jwtDecode(token, secret)
        req.user = decoded.payload
        next()
    eclipse error:
        res.status(403).json({"error": "Invalid token"})
```

### Password Hashing

```quasar
# Hash de senha
star password = "minhaSenhaSegura123"
star hashedPassword = passwordHash(password, 12)  # 12 salt rounds

# Verificar senha
star isValidPassword = passwordVerify(password, hashedPassword)

# Sistema de login completo
orbit loginUser(username, password):
    star user = findUserByUsername(username)
    
    nebula not user:
        warp {"error": "User not found", "status": 404}
    
    star isValid = passwordVerify(password, user.password_hash)
    
    nebula not isValid:
        warp {"error": "Invalid password", "status": 401}
    
    star payload = {
        "user_id": user.id,
        "username": user.username,
        "role": user.role
    }
    
    star token = jwtEncode(payload, secret)
    
    warp {"token": token, "user": payload}
```

### OAuth2

```quasar
# Configuração OAuth2
star oauth2Config = {
    "clientId": "your-client-id",
    "clientSecret": "your-client-secret",
    "redirectUri": "http://localhost:3000/auth/callback",
    "authUrl": "https://accounts.google.com/o/oauth2/v2/auth",
    "tokenUrl": "https://oauth2.googleapis.com/token",
    "scope": "openid email profile"
}

star oauth2 = oauth2Create(oauth2Config)

# Rota de login
webGet(app, "/auth/login", orbit(req, res):
    star authUrl = oauth2GetAuthUrl(oauth2, "random-state-123")
    res.redirect(authUrl)
)

# Callback OAuth2
webGet(app, "/auth/callback", orbit(req, res):
    star code = req.query["code"]
    star state = req.query["state"]
    
    nova:
        star tokens = oauth2.exchangeCodeForToken(code)
        star userInfo = getUserInfoWithToken(tokens.access_token)
        
        # Criar sessão local
        star localToken = createLocalJWT(userInfo)
        
        res.json({"token": localToken, "user": userInfo})
    eclipse error:
        res.status(400).json({"error": error.message})
)
```

---

## 6. WebSockets

### Servidor WebSocket

```quasar
import websocket

# Criar servidor
star wsServer = wsCreateServer({"port": 8080})

# Event handlers
wsServer.onConnection = orbit(connection):
    emit "Nova conexão:", connection.id
    
    # Mensagem de boas-vindas
    wsSend(connection, jsonStringify({
        "type": "welcome",
        "message": "Conectado ao servidor Quasar WebSocket"
    }))

wsServer.onMessage = orbit(connection, message):
    star data = jsonParse(message)
    
    match data.type:
        case "chat":
            # Broadcast para todos
            wsBroadcast(wsServer, message)
        
        case "private":
            # Mensagem privada
            star targetConnection = findConnection(data.to)
            nebula targetConnection:
                wsSend(targetConnection, message)
        
        case "join_room":
            connection.joinRoom(data.room)
            broadcastToRoom(wsServer, data.room, {
                "type": "user_joined",
                "user": connection.id
            })

# Iniciar servidor
wsServerStart(wsServer)
```

### Cliente WebSocket

```quasar
# Criar cliente
star wsClient = wsCreateClient("ws://localhost:8080")

# Conectar
wsClient.connect()

# Event handlers
wsClient.on("open", orbit():
    emit "Conectado ao servidor"
    
    # Enviar mensagem
    wsClient.send(jsonStringify({
        "type": "chat",
        "message": "Olá servidor!",
        "user": "cliente_quasar"
    }))
)

wsClient.on("message", orbit(data):
    star message = jsonParse(data)
    emit "Mensagem recebida:", message
)

wsClient.on("close", orbit():
    emit "Conexão fechada"
)
```

### Sistema de Chat em Tempo Real

```quasar
# Servidor de chat
star chatRooms = {"general": [], "tech": [], "random": []}

orbit handleChatMessage(connection, data):
    star message = {
        "id": generateMessageId(),
        "user": connection.user.username,
        "message": data.message,
        "room": data.room,
        "timestamp": getCurrentTimestamp()
    }
    
    # Salvar mensagem
    chatRooms[data.room].append(message)
    
    # Broadcast para sala
    broadcastToRoom(wsServer, data.room, {
        "type": "new_message",
        "message": message
    })

# Sistema de presença
star onlineUsers = {}

orbit handleUserPresence(connection, status):
    onlineUsers[connection.id] = {
        "username": connection.user.username,
        "status": status,
        "last_seen": getCurrentTimestamp()
    }
    
    # Notificar mudança de status
    wsBroadcast(wsServer, {
        "type": "presence_update",
        "user": connection.user.username,
        "status": status
    })
```

---

## 7. HTTP Client Avançado

### Configuração Avançada

```quasar
star advancedClient = httpCreateClient({
    "baseURL": "https://api.quasar.dev/v1",
    "timeout": 30000,
    "retries": 3,
    "retryDelay": 1000,
    "headers": {
        "User-Agent": "QuasarApp/1.0.0",
        "Accept": "application/json",
        "Content-Type": "application/json"
    }
})

# Interceptador de autenticação
advancedClient.addRequestInterceptor(orbit(config):
    star token = getStoredToken()
    nebula token:
        config.headers["Authorization"] = "Bearer " + token
    warp config
)

# Interceptador de retry
advancedClient.addResponseInterceptor(orbit(response):
    nebula response.status >= 500:
        # Retry lógica
        warp retryRequest(response.config)
    warp response
)
```

### Upload de Arquivos

```quasar
orbit uploadFile(filePath, endpoint):
    star fileData = readFile(filePath)
    star fileName = getFileName(filePath)
    
    star formData = createFormData()
    formData.append("file", fileData, fileName)
    formData.append("description", "Upload via Quasar")
    
    star response = httpPost(endpoint, formData, {
        "headers": {"Content-Type": "multipart/form-data"}
    })
    
    warp response

# Upload com progress
orbit uploadWithProgress(filePath, endpoint, onProgress):
    star fileSize = getFileSize(filePath)
    star uploaded = 0
    
    # Stream upload
    star stream = createFileStream(filePath)
    
    stream.onData = orbit(chunk):
        uploaded += chunk.length
        star progress = (uploaded / fileSize) * 100
        onProgress(progress)
    
    warp streamUpload(stream, endpoint)
```

### Cache e Performance

```quasar
# Sistema de cache
star apiCache = {}
star cacheExpiry = 300000  # 5 minutos

orbit cachedRequest(url, options):
    star cacheKey = generateCacheKey(url, options)
    star cached = apiCache[cacheKey]
    
    nebula cached and (getCurrentTime() - cached.timestamp) < cacheExpiry:
        warp cached.data
    
    star response = httpGet(url, options)
    
    apiCache[cacheKey] = {
        "data": response,
        "timestamp": getCurrentTime()
    }
    
    warp response

# Rate limiting
star rateLimiter = {
    "requests": 0,
    "resetTime": getCurrentTime() + 60000  # 1 minuto
}

orbit checkRateLimit():
    nebula getCurrentTime() > rateLimiter.resetTime:
        rateLimiter.requests = 0
        rateLimiter.resetTime = getCurrentTime() + 60000
    
    nebula rateLimiter.requests >= 100:  # 100 requests por minuto
        throw new Error("Rate limit exceeded")
    
    rateLimiter.requests += 1
```

---

## 8. Exemplos Práticos

### API de E-commerce

```quasar
import web
import auth
import json

star app = webCreateApp()
star products = []
star orders = []

# Middleware de autenticação
app.use(orbit(req, res, next):
    nebula req.url.startsWith("/api/admin"):
        star token = req.headers["authorization"]
        star user = verifyAdminToken(token)
        req.user = user
    next()
)

# Produtos
webGet(app, "/api/products", orbit(req, res):
    star category = req.query["category"]
    star filteredProducts = nebula category ? 
        filterByCategory(products, category) : products
    
    res.json({"products": filteredProducts})
)

webPost(app, "/api/products", orbit(req, res):
    star product = req.json
    product["id"] = generateId()
    product["created_at"] = getCurrentTime()
    
    products.append(product)
    res.status(201).json(product)
)

# Carrinho de compras
webPost(app, "/api/cart/add", orbit(req, res):
    star userId = req.user.id
    star productId = req.json["product_id"]
    star quantity = req.json["quantity"] or 1
    
    star cart = getOrCreateCart(userId)
    addToCart(cart, productId, quantity)
    
    res.json(cart)
)

# Checkout
webPost(app, "/api/checkout", orbit(req, res):
    star userId = req.user.id
    star cart = getCart(userId)
    
    # Validar itens
    star validation = validateCart(cart)
    nebula not validation.valid:
        res.status(400).json(validation.errors)
        warp
    
    # Processar pagamento
    star payment = processPayment(req.json["payment_info"])
    nebula not payment.success:
        res.status(400).json({"error": "Payment failed"})
        warp
    
    # Criar pedido
    star order = createOrder(userId, cart, payment)
    orders.append(order)
    clearCart(userId)
    
    res.json(order)
)
```

### API de Monitoramento

```quasar
# Sistema de métricas
star metrics = {
    "requests": 0,
    "errors": 0,
    "response_times": []
}

# Middleware de métricas
orbit metricsMiddleware(req, res, next):
    star startTime = getCurrentTime()
    metrics.requests += 1
    
    # Override res.json para capturar erros
    star originalJson = res.json
    res.json = orbit(data):
        star endTime = getCurrentTime()
        star responseTime = endTime - startTime
        
        metrics.response_times.append(responseTime)
        
        nebula res.statusCode >= 400:
            metrics.errors += 1
        
        originalJson(data)
    
    next()

# Endpoint de health check
webGet(app, "/health", orbit(req, res):
    star health = {
        "status": "healthy",
        "timestamp": getCurrentTime(),
        "uptime": getUptime(),
        "memory": getMemoryUsage(),
        "metrics": {
            "total_requests": metrics.requests,
            "error_rate": metrics.errors / metrics.requests,
            "avg_response_time": calculateAverage(metrics.response_times)
        }
    }
    
    res.json(health)
)

# Endpoint de métricas detalhadas
webGet(app, "/metrics", orbit(req, res):
    res.json({
        "requests_per_minute": getRequestsPerMinute(),
        "error_breakdown": getErrorBreakdown(),
        "response_time_percentiles": {
            "p50": getPercentile(metrics.response_times, 50),
            "p90": getPercentile(metrics.response_times, 90),
            "p99": getPercentile(metrics.response_times, 99)
        }
    })
)
```

### Sistema de Notificações

```quasar
import websocket

star notificationServer = wsCreateServer({"port": 8081})
star subscribers = {}

# Subscrever a notificações
orbit subscribeToNotifications(userId, connection):
    nebula not subscribers[userId]:
        subscribers[userId] = []
    
    subscribers[userId].append(connection)

# Enviar notificação
orbit sendNotification(userId, notification):
    star userConnections = subscribers[userId]
    
    nebula userConnections:
        foreach connection in userConnections:
            wsSend(connection, jsonStringify({
                "type": "notification",
                "data": notification
            }))

# API endpoint para enviar notificação
webPost(app, "/api/notifications/send", orbit(req, res):
    star notification = req.json
    
    match notification.type:
        case "broadcast":
            # Enviar para todos
            foreach userId in subscribers:
                sendNotification(userId, notification)
        
        case "targeted":
            # Enviar para usuários específicos
            foreach userId in notification.recipients:
                sendNotification(userId, notification)
        
        case "role_based":
            # Enviar baseado em role
            star targetUsers = getUsersByRole(notification.role)
            foreach user in targetUsers:
                sendNotification(user.id, notification)
    
    res.json({"status": "sent", "recipients": getRecipientCount()})
)

# Template de notificações
orbit createNotificationTemplate(type, data):
    match type:
        case "order_confirmation":
            warp {
                "title": "Pedido Confirmado",
                "message": "Seu pedido #" + data.order_id + " foi confirmado",
                "icon": "check-circle",
                "action_url": "/orders/" + data.order_id
            }
        
        case "new_message":
            warp {
                "title": "Nova Mensagem",
                "message": data.sender + " enviou uma mensagem",
                "icon": "message",
                "action_url": "/chat/" + data.chat_id
            }
        
        default:
            warp {
                "title": "Notificação",
                "message": data.message,
                "icon": "info"
            }
```

---

## 9. Melhores Práticas

### Estrutura de Projeto

```
projeto_quasar/
├── src/
│   ├── controllers/
│   │   ├── user_controller.qsr
│   │   └── product_controller.qsr
│   ├── models/
│   │   ├── user_model.qsr
│   │   └── product_model.qsr
│   ├── middleware/
│   │   ├── auth_middleware.qsr
│   │   └── logging_middleware.qsr
│   ├── services/
│   │   ├── email_service.qsr
│   │   └── payment_service.qsr
│   └── utils/
│       ├── validation.qsr
│       └── helpers.qsr
├── config/
│   ├── development.yaml
│   ├── production.yaml
│   └── test.yaml
├── tests/
│   ├── api_tests.qsr
│   └── integration_tests.qsr
└── main.qsr
```

### Error Handling

```quasar
# Error classes customizadas
galaxy ApiError:
    orbit __init__(self, message, status_code):
        self.message = message
        self.status_code = status_code

galaxy ValidationError(ApiError):
    orbit __init__(self, message):
        super().__init__(message, 400)

galaxy NotFoundError(ApiError):
    orbit __init__(self, resource):
        super().__init__(resource + " not found", 404)

# Error handler global
orbit errorHandler(error, req, res, next):
    emit "Error:", error.message
    
    nebula error instanceof ApiError:
        res.status(error.status_code).json({
            "error": error.message,
            "status": error.status_code
        })
    comet:
        res.status(500).json({
            "error": "Internal server error",
            "status": 500
        })

app.use(errorHandler)
```

### Validação de Dados

```quasar
# Schema de validação
star userSchema = {
    "name": {"type": "string", "required": energy, "min_length": 2},
    "email": {"type": "email", "required": energy},
    "age": {"type": "number", "min": 18, "max": 120},
    "role": {"type": "enum", "values": ["user", "admin", "moderator"]}
}

orbit validateData(data, schema):
    star errors = []
    
    foreach field in schema:
        star fieldSchema = schema[field]
        star value = data[field]
        
        # Required check
        nebula fieldSchema.required and not value:
            errors.append("Field " + field + " is required")
            continue
        
        # Type check
        nebula value and not validateType(value, fieldSchema.type):
            errors.append("Field " + field + " must be " + fieldSchema.type)
        
        # Additional validations...
    
    warp {"valid": errors.length == 0, "errors": errors}

# Middleware de validação
orbit validationMiddleware(schema):
    warp orbit(req, res, next):
        star validation = validateData(req.json, schema)
        
        nebula not validation.valid:
            res.status(400).json({
                "error": "Validation failed",
                "details": validation.errors
            })
            warp
        
        next()
```

### Logging e Monitoramento

```quasar
# Sistema de logging
galaxy Logger:
    orbit __init__(self, level):
        self.level = level
        self.levels = {"DEBUG": 0, "INFO": 1, "WARN": 2, "ERROR": 3}
    
    orbit log(self, level, message, data):
        nebula self.levels[level] >= self.levels[self.level]:
            star entry = {
                "timestamp": getCurrentTimestamp(),
                "level": level,
                "message": message,
                "data": data,
                "service": "quasar-api"
            }
            
            # Log para arquivo/console/sistema externo
            self.writeLog(entry)
    
    orbit info(self, message, data):
        self.log("INFO", message, data)
    
    orbit error(self, message, data):
        self.log("ERROR", message, data)

star logger = Logger("INFO")

# Middleware de logging
orbit loggingMiddleware(req, res, next):
    star requestId = generateRequestId()
    req.requestId = requestId
    
    logger.info("Request started", {
        "request_id": requestId,
        "method": req.method,
        "url": req.url,
        "ip": req.ip
    })
    
    next()
```

### Testes de API

```quasar
# Framework de testes
galaxy ApiTestSuite:
    orbit __init__(self, baseUrl):
        self.baseUrl = baseUrl
        self.client = httpCreateClient({"baseURL": baseUrl})
    
    orbit testEndpoint(self, method, path, data, expectedStatus):
        nova:
            star response = self.client.request({
                "method": method,
                "url": path,
                "data": data
            })
            
            nebula response.status != expectedStatus:
                throw new Error("Expected " + expectedStatus + " but got " + response.status)
            
            emit "✓ " + method + " " + path + " - " + response.status
            warp response
        eclipse error:
            emit "✗ " + method + " " + path + " - " + error.message
            throw error

# Executar testes
star tests = ApiTestSuite("http://localhost:3000")

orbit runApiTests():
    # Teste de health check
    tests.testEndpoint("GET", "/health", space, 200)
    
    # Teste de criação de usuário
    star userData = {"name": "Test User", "email": "test@example.com"}
    star createResponse = tests.testEndpoint("POST", "/api/users", userData, 201)
    
    # Teste de busca de usuário
    star userId = createResponse.data.id
    tests.testEndpoint("GET", "/api/users/" + userId, space, 200)
    
    emit "Todos os testes passaram! ✓"

runApiTests()
```

---

## 10. Referência de APIs

### QuasarWeb Framework

| Função | Descrição | Parâmetros |
|--------|-----------|------------|
| `webCreateApp()` | Cria uma nova aplicação web | `options?` |
| `webGet(app, path, handler)` | Define rota GET | `app, path, handler` |
| `webPost(app, path, handler)` | Define rota POST | `app, path, handler` |
| `webPut(app, path, handler)` | Define rota PUT | `app, path, handler` |
| `webDelete(app, path, handler)` | Define rota DELETE | `app, path, handler` |
| `webRun(app, port, host)` | Inicia o servidor | `app, port?, host?` |

### JSON Module

| Função | Descrição | Parâmetros |
|--------|-----------|------------|
| `jsonParse(string)` | Converte JSON string para objeto | `jsonString` |
| `jsonStringify(obj, indent?)` | Converte objeto para JSON string | `object, indent?` |
| `jsonValidate(string)` | Valida JSON string | `jsonString` |
| `jsonQuery(obj, path)` | Query JSONPath | `object, path` |
| `jsonMerge(obj1, obj2)` | Merge de objetos | `object1, object2` |

### Authentication Module

| Função | Descrição | Parâmetros |
|--------|-----------|------------|
| `jwtEncode(payload, secret, alg?)` | Cria JWT token | `payload, secret, algorithm?` |
| `jwtDecode(token, secret, verify?)` | Decodifica JWT | `token, secret, verify?` |
| `passwordHash(password, rounds?)` | Hash de senha | `password, saltRounds?` |
| `passwordVerify(password, hash)` | Verifica senha | `password, hashedPassword` |
| `generateSecret(length?)` | Gera secret aleatório | `length?` |

### WebSocket Module

| Função | Descrição | Parâmetros |
|--------|-----------|------------|
| `wsCreateServer(options)` | Cria servidor WebSocket | `options` |
| `wsCreateClient(url)` | Cria cliente WebSocket | `url` |
| `wsSend(connection, message)` | Envia mensagem | `connection, message` |
| `wsBroadcast(server, message)` | Broadcast para todos | `server, message` |

### HTTP Client

| Função | Descrição | Parâmetros |
|--------|-----------|------------|
| `httpGet(url, options?)` | GET request | `url, options?` |
| `httpPost(url, data, options?)` | POST request | `url, data, options?` |
| `httpPut(url, data, options?)` | PUT request | `url, data, options?` |
| `httpDelete(url, options?)` | DELETE request | `url, options?` |
| `httpCreateClient(options)` | Cria cliente HTTP | `options` |

---

## Conclusão

A linguagem Quasar oferece um ecossistema completo para desenvolvimento de APIs modernas e integrações robustas. Com o QuasarWeb framework, suporte nativo a múltiplos formatos de dados, autenticação avançada e comunicação em tempo real via WebSockets, você pode criar aplicações web escaláveis e performáticas.

### Próximos Passos

1. **Explore os exemplos** - Execute os testes incluídos no projeto
2. **Crie sua primeira API** - Use o QuasarWeb para construir uma API simples
3. **Implemente autenticação** - Adicione JWT e OAuth2 aos seus projetos
4. **Experimente WebSockets** - Crie aplicações em tempo real
5. **Contribua** - Ajude a expandir o ecossistema Quasar

### Recursos Adicionais

- 📚 [Documentação completa da linguagem](./README.md)
- 🧪 [Testes de exemplo](../tests/)
- 💻 [Código fonte dos módulos](../src/modules/)
- 🌐 [Site oficial](https://quasar.dev)

---

*Documentação gerada para Quasar Language v1.0.0*