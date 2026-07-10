const db = require("../config/db");


const User = {


    create: async (userData)=>{


        const sql = `
        INSERT INTO users
        (name,email,password,role)

        VALUES (?,?,?,?)
        `;


        const [result] = await db.query(

            sql,

            [
                userData.name,
                userData.email,
                userData.password,
                userData.role
            ]

        );


        return result;


    },



    findByEmail: async(email)=>{


        const sql = `
        SELECT *

        FROM users

        WHERE email = ?

        `;


        const [rows] = await db.query(

            sql,

            [email]

        );


        return rows;


    }


};


module.exports = User;