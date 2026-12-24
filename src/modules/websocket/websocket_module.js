/**
 * Quasar WebSocket Module
 * Biblioteca completa de WebSockets para comunicação em tempo real
 */

const crypto = require('crypto');
const { QuasarCallable } = require('../../runtime/runtime');

// === WEBSOCKET IMPLEMENTATION ===
class QuasarWebSocketServer {
    constructor(options = {}) {
        this.port = options.port || 8080;
        this.host = options.host || 'localhost';
        this.server = null;
        this.connections = new Map();
        this.rooms = new Map();
        this.connectionId = 0;
        
        // Event handlers
        this.onConnection = null;
        this.onMessage = null;
        this.onClose = null;
        this.onError = null;
    }

    start(callback) {
        const http = require('http');
        
        this.server = http.createServer();
        
        this.server.on('upgrade', (request, socket, head) => {
            this.handleUpgrade(request, socket, head);
        });
        
        this.server.listen(this.port, this.host, () => {
            console.log(`WebSocket server running on ws://${this.host}:${this.port}`);
            if (callback) callback();
        });
        
        return this.server;
    }

    handleUpgrade(request, socket, head) {
        // WebSocket handshake
        const key = request.headers['sec-websocket-key'];
        if (!key) {
            socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
            return;
        }

        const acceptKey = this.generateAcceptKey(key);
        
        const responseHeaders = [
            'HTTP/1.1 101 Switching Protocols',
            'Upgrade: websocket',
            'Connection: Upgrade',
            `Sec-WebSocket-Accept: ${acceptKey}`,
            '\r\n'
        ].join('\r\n');
        
        socket.write(responseHeaders);
        
        // Create connection
        const connectionId = ++this.connectionId;
        const connection = new QuasarWebSocketConnection(connectionId, socket, this);
        this.connections.set(connectionId, connection);
        
        // Handle connection events
        connection.on('message', (data) => {
            if (this.onMessage) {
                this.onMessage(connection, data);
            }
        });
        
        connection.on('close', () => {
            this.connections.delete(connectionId);
            this.removeFromAllRooms(connectionId);
            if (this.onClose) {
                this.onClose(connection);
            }
        });
        
        connection.on('error', (error) => {
            if (this.onError) {
                this.onError(connection, error);
            }
        });
        
        // Trigger connection event
        if (this.onConnection) {
            this.onConnection(connection);
        }
    }

    generateAcceptKey(key) {
        const WEBSOCKET_MAGIC_STRING = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
        return crypto
            .createHash('sha1')
            .update(key + WEBSOCKET_MAGIC_STRING)
            .digest('base64');
    }

    broadcast(message) {
        for (const connection of this.connections.values()) {
            connection.send(message);
        }
    }

    broadcastToRoom(room, message) {
        const roomConnections = this.rooms.get(room);
        if (roomConnections) {
            for (const connectionId of roomConnections) {
                const connection = this.connections.get(connectionId);
                if (connection) {
                    connection.send(message);
                }
            }
        }
    }

    addToRoom(connectionId, room) {
        if (!this.rooms.has(room)) {
            this.rooms.set(room, new Set());
        }
        this.rooms.get(room).add(connectionId);
    }

    removeFromRoom(connectionId, room) {
        const roomConnections = this.rooms.get(room);
        if (roomConnections) {
            roomConnections.delete(connectionId);
            if (roomConnections.size === 0) {
                this.rooms.delete(room);
            }
        }
    }

    removeFromAllRooms(connectionId) {
        for (const [room, connections] of this.rooms.entries()) {
            connections.delete(connectionId);
            if (connections.size === 0) {
                this.rooms.delete(room);
            }
        }
    }

    stop() {
        if (this.server) {
            // Close all connections
            for (const connection of this.connections.values()) {
                connection.close();
            }
            
            this.server.close();
            this.server = null;
        }
    }
}

class QuasarWebSocketConnection {
    constructor(id, socket, server) {
        this.id = id;
        this.socket = socket;
        this.server = server;
        this.eventHandlers = new Map();
        
        this.socket.on('data', (buffer) => {
            try {
                const frame = this.parseFrame(buffer);
                if (frame) {
                    this.emit('message', frame.payload);
                }
            } catch (error) {
                this.emit('error', error);
            }
        });
        
        this.socket.on('close', () => {
            this.emit('close');
        });
        
        this.socket.on('error', (error) => {
            this.emit('error', error);
        });
    }

    on(event, handler) {
        if (!this.eventHandlers.has(event)) {
            this.eventHandlers.set(event, []);
        }
        this.eventHandlers.get(event).push(handler);
    }

    emit(event, ...args) {
        const handlers = this.eventHandlers.get(event);
        if (handlers) {
            for (const handler of handlers) {
                try {
                    handler(...args);
                } catch (error) {
                    console.error('Error in event handler:', error);
                }
            }
        }
    }

    send(message) {
        if (this.socket.readyState === 'open' || !this.socket.destroyed) {
            const frame = this.createFrame(message);
            this.socket.write(frame);
        }
    }

    close() {
        this.socket.end();
    }

    joinRoom(room) {
        this.server.addToRoom(this.id, room);
    }

    leaveRoom(room) {
        this.server.removeFromRoom(this.id, room);
    }

    parseFrame(buffer) {
        if (buffer.length < 2) return null;

        let offset = 0;
        const firstByte = buffer[offset++];
        const secondByte = buffer[offset++];

        // const fin = (firstByte & 0x80) === 0x80;
        const opcode = firstByte & 0x0F;
        const masked = (secondByte & 0x80) === 0x80;
        let payloadLength = secondByte & 0x7F;

        // Extended payload length
        if (payloadLength === 126) {
            if (buffer.length < offset + 2) return null;
            payloadLength = buffer.readUInt16BE(offset);
            offset += 2;
        } else if (payloadLength === 127) {
            if (buffer.length < offset + 8) return null;
            payloadLength = buffer.readBigUInt64BE(offset);
            offset += 8;
        }

        // Masking key
        let maskingKey = null;
        if (masked) {
            if (buffer.length < offset + 4) return null;
            maskingKey = buffer.slice(offset, offset + 4);
            offset += 4;
        }

        // Payload
        if (buffer.length < offset + payloadLength) return null;
        let payload = buffer.slice(offset, offset + Number(payloadLength));

        // Unmask payload
        if (masked && maskingKey) {
            for (let i = 0; i < payload.length; i++) {
                payload[i] ^= maskingKey[i % 4];
            }
        }

        // Convert to string for text frames
        if (opcode === 0x1) { // Text frame
            payload = payload.toString('utf8');
        }

        return { opcode, payload };
    }

    createFrame(message) {
        const data = Buffer.from(message, 'utf8');
        const dataLength = data.length;

        let frame;
        if (dataLength < 126) {
            frame = Buffer.allocUnsafe(2 + dataLength);
            frame[0] = 0x81; // FIN + text frame
            frame[1] = dataLength;
            data.copy(frame, 2);
        } else if (dataLength < 65536) {
            frame = Buffer.allocUnsafe(4 + dataLength);
            frame[0] = 0x81; // FIN + text frame
            frame[1] = 126;
            frame.writeUInt16BE(dataLength, 2);
            data.copy(frame, 4);
        } else {
            frame = Buffer.allocUnsafe(10 + dataLength);
            frame[0] = 0x81; // FIN + text frame
            frame[1] = 127;
            frame.writeBigUInt64BE(BigInt(dataLength), 2);
            data.copy(frame, 10);
        }

        return frame;
    }
}

// === CLIENT WEBSOCKET ===
class QuasarWebSocketClient {
    constructor(url) {
        this.url = url;
        this.socket = null;
        this.eventHandlers = new Map();
    }

    connect() {
        return new Promise((resolve, reject) => {
            // Mock implementation - would need actual WebSocket client
            setTimeout(() => {
                this.emit('open');
                resolve();
            }, 100);
        });
    }

    send(message) {
        // Mock implementation
        console.log(`Sending: ${message}`);
    }

    close() {
        if (this.socket) {
            this.socket.close();
        }
        this.emit('close');
    }

    on(event, handler) {
        if (!this.eventHandlers.has(event)) {
            this.eventHandlers.set(event, []);
        }
        this.eventHandlers.get(event).push(handler);
    }

    emit(event, ...args) {
        const handlers = this.eventHandlers.get(event);
        if (handlers) {
            for (const handler of handlers) {
                handler(...args);
            }
        }
    }
}

// === FUNÇÕES PARA QUASAR ===

class WebSocketCreateServerFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const options = args[0] || {};
        return new QuasarWebSocketServer(options);
    }
    toString() { return "<native fn wsCreateServer>"; }
}

class WebSocketServerStartFunction extends QuasarCallable {
    arity() { return -1; }
    call(interpreter, args) {
        const server = args[0];
        const callback = args[1] || null;
        
        if (!(server instanceof QuasarWebSocketServer)) {
            throw new Error("First argument must be WebSocket server instance");
        }
        
        return server.start(callback);
    }
    toString() { return "<native fn wsServerStart>"; }
}

class WebSocketCreateClientFunction extends QuasarCallable {
    arity() { return 1; }
    call(interpreter, args) {
        const url = args[0];
        return new QuasarWebSocketClient(url);
    }
    toString() { return "<native fn wsCreateClient>"; }
}

class WebSocketSendFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const connection = args[0];
        const message = args[1];
        
        if (connection && typeof connection.send === 'function') {
            connection.send(String(message));
        } else {
            throw new Error("First argument must be WebSocket connection");
        }
        
        return null;
    }
    toString() { return "<native fn wsSend>"; }
}

class WebSocketBroadcastFunction extends QuasarCallable {
    arity() { return 2; }
    call(interpreter, args) {
        const server = args[0];
        const message = args[1];
        
        if (!(server instanceof QuasarWebSocketServer)) {
            throw new Error("First argument must be WebSocket server instance");
        }
        
        server.broadcast(String(message));
        return null;
    }
    toString() { return "<native fn wsBroadcast>"; }
}

module.exports = {
    name: 'websocket',
    version: '1.0.0',
    description: 'WebSocket library for real-time communication in Quasar',
    
    functions: {
        'wsCreateServer': WebSocketCreateServerFunction,
        'wsServerStart': WebSocketServerStartFunction,
        'wsCreateClient': WebSocketCreateClientFunction,
        'wsSend': WebSocketSendFunction,
        'wsBroadcast': WebSocketBroadcastFunction
    },
    
    classes: {
        WebSocketServer: QuasarWebSocketServer,
        WebSocketClient: QuasarWebSocketClient,
        WebSocketConnection: QuasarWebSocketConnection
    }
};