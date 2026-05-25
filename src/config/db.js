import { Connection } from 'mysql2';
import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'projeto_harve_quiz'
});

console.log('Conectado ao MySql LocalHost')
export default connection;

