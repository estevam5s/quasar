const { LiteralNode } = require('./src/parser/ast');

console.log('Creating LiteralNode...');
const node = new LiteralNode("test");

console.log('Node:', node);
console.log('Node has accept?', typeof node.accept);
console.log('Node constructor:', node.constructor.name);
console.log('Node prototype chain:', Object.getPrototypeOf(node).constructor.name);

if (node.accept) {
    console.log('Accept method works!');
} else {
    console.log('No accept method!');
}