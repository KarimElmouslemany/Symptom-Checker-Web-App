require("dotenv").config();
const { Client } = require("pg");
const bcrypt = require("bcrypt");
let connection = null;
if(process.env.NODE_ENV === "development"){
  connection = process.env.DATABASE_URL_LOCAL;
}else if(process.env.NODE_ENV === "production"){
  connection =  process.env.DATABASE_URL;
}else{
  console.log("No database connection found");
}
console.log("NODE_ENV is: ", process.env.NODE_ENV);
const client = new Client({
  connectionString: connection,
  user: process.env.DATABASE_USER,
  port: process.env.DATABASE_PORT,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
});

client.connect();
// console.log("this is clinet after connection: " ,client);
async function main_database(email, password, type) {
  console.log("main database function trigred");
  let message = null;
  if (type == "get") {
    message = await GetUser(email, password);
    console.log(
      "this the message ( inside the database file): ",
      message.messageJSON,
    );
    return message;
  } else if (type == "creat") {
    message = await creatUser(email, password);
    return message;
  }
}

async function checkuserexist(Email) {
  let checker = null;
  const query = ` SELECT EXISTS
    (SELECT 1 FROM Users WHERE email = $1)`;
  checker = await client.query(query, [Email]);
  console.log("this users does not exist ", checker.rows);
  return checker.rows[0].exists;
}
async function hashing_process(password) {
  try {
    const saltRounds = 10;
    const salt = await bcrypt.genSalt(saltRounds);
    console.log("this is the ", salt);
    const hashed_password = await bcrypt.hash(password, salt);
    console.log("this the length of the password ", hashed_password.length);
    if (hashed_password.length == 0) {
      console.log("there is no hashiing password");
      return "there is no hashiing password";
    } else {
      return hashed_password;
    }
  } catch (err) {
    return err.message;
  }
}
async function GetUser(Email, password) {
  let database_output = null;
  let hashed_passowrd_checker = null;
  try {
    const query = `SELECT id,email,password FROM Users 
    WHERE email = $1;`;
    database_output = await client.query(query, [Email]);
    if (database_output.rowCount === 0) {
      return {
        messageJSON: `Invalid email or password`,
        checker: false,
        debugger:
          "user does not exist error occured in database_output.row count",
      };
    }
    hashed_passowrd_checker = await check_hash_password(database_output.rows[0].password,password);
    if(hashed_passowrd_checker === false){
         return {
        messageJSON: `Invalid email or password`,
        checker: false,
        debugger:
          "users password does not match hashpassword",
      };
    }
    console.log("database output for rows: " , database_output.rows[0].id);
    return { messageJSON: "", id:database_output.rows[0].id, checker: true, debugger: "nothing to debuge"};
    
  } catch (err) {
    console.log(err.message);
  }
}
async function check_hash_password(hashed_passowrd, users_password) {
  return bcrypt.compare(users_password, hashed_passowrd);
}
async function creatUser(email, password) {
  console.log("creat user function triggred");
  let checker_user = await checkuserexist(email);
  console.log("this the check_useer function: ", checker_user);
  if (checker_user == false) {
    let hashed_passowrd_in_users = await hashing_process(password);
    const query = `INSERT INTO Users (Email, password)
    VALUES ($1, $2)`;
    client.query(query, [email, hashed_passowrd_in_users], (err, res) => {
      if (!err) {
        console.log(res.rows);
      } else {
        console.log(err.message);
      }
    });
    return { messageJSON: "Account created", accout_created: true };
  } else {
    return { messageJSON: "this Account already exist", accout_created: false };
  }
}
module.exports = { client, main_database };
