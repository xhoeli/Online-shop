const express = require("express");
const bodyParser = require("body-parser")
const cors = require("cors")
const app = express();
const mysql = require("mysql2")
const multer = require("multer");
const path = require("path")


app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Onabona2002!",
    datbase: "xhoiapp",
});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images')
    },
    filename: (req, file, cb) => {
        cb(null, file.filename + "_" + Date.now() + path.extname(file.originalname));
    }
})

const upload = multer({
    storage: storage
})

app.post('/login', (req, res) => {
    const sql = "SELECT * FROM xhoiapp.login WHERE username = ? AND password = ?";

    db.query(sql, [req.body.username, req.body.password], (err, data) => {
        if (err) return res.json("Error");
        if (data.length > 0) {
            return res.json("Login Successfully");
        } else {
            return res.json("No record")
        }

    })
})

app.post('/signup', (req, res) => {
    const sqlAddNewUser = "INSERT INTO xhoiapp.login (username, password, email, phonenr) VALUES (?, ?, ?, ?);"

    db.query(sqlAddNewUser, [req.body.username, req.body.password, req.body.email, req.body.phoneNr], (err, data) => {
        if (err) return res.json("Error");
        if (data.length > 0) {
            return res.json("Sign ip Successfully");
        } else {
            return res.json("No")
        }
    })
})

app.get('/getItems', (req, res) => {
    const sqlGetItems = "SELECT * FROM xhoiapp.shop;"
    db.query(sqlGetItems, (err, result) => {
        res.send(result);
    })
})

app.get('/getMyItems/:userId', (req, res) => {
    const username = req.params.userId;

    const sqlGetMyItems = "SELECT * FROM xhoiapp.shop WHERE userId = ?;"
    db.query(sqlGetMyItems, [username], (err, result) => {
        res.send(result);
    })
})

app.get('/getBuyOrders/:userId', (req, res) => {
    const username = req.params.userId;

    const sqlGetMyBuyItems = "SELECT s.*, b.orderDate FROM xhoiapp.shop s JOIN xhoiapp.buying_orders b ON s.objectId = b.objectId WHERE b.boughtBy = ?;"
    db.query(sqlGetMyBuyItems, [username], (err, result) => {
        res.send(result);
    })
})

// beje qe e ndryshove ket se eshte expensive
app.get('/getSoldOrders/:userId', (req, res) => {
    const username = req.params.userId;

    const sqlGetMyBuyItems = "SELECT s.*, b.orderDate FROM xhoiapp.shop s JOIN xhoiapp.buying_orders b ON s.objectId = b.objectId WHERE s.userId = ?;"
    db.query(sqlGetMyBuyItems, [username], (err, result) => {
        res.send(result);
    })
})

app.get('/getUserRentOrders/:userId', (req, res) => {
    const username = req.params.userId;
    const sqlGetUsersRentItems = "SELECT s.*, r.startDate, r.endDate, r.orderDate FROM xhoiapp.shop s JOIN xhoiapp.renting_orders r ON s.objectId = r.objectId WHERE r.rentedBy = ?;"
    db.query(sqlGetUsersRentItems, [username], (err, result) => {
        res.send(result);
    })
})

app.get('/getUsersRentedOrders/:userId', (req, res) => {
    const username = req.params.userId;
    const sqlGetUsersRentedItems = "SELECT s.*, r.startDate, r.endDate, r.orderDate FROM xhoiapp.shop s JOIN xhoiapp.renting_orders r ON s.objectId = r.objectId WHERE s.userId = ?;"
    db.query(sqlGetUsersRentedItems, [username], (err, result) => {
        res.send(result);
    })
})

app.get('/getAllRentOrders', (req, res) => {
    const sqlGetRentItems = "SELECT s.objectId, r.idrenting_orders, s.rentingPricePerDay, r.startDate, r.endDate, r.orderDate FROM xhoiapp.shop s JOIN xhoiapp.renting_orders r ON s.objectId = r.objectId;"
    db.query(sqlGetRentItems, (err, result) => {
        res.send(result);
    })
})

app.get('/getSoldOrders/:userId', (req, res) => {
    const username = req.params.userId;
    const status = "sold";
    const sqlGetMySoldItems = "SELECT * FROM xhoiapp.shop WHERE userId = ? AND status = ?;"
    db.query(sqlGetMySoldItems, [username, status], (err, result) => {
        res.send(result);
    })
})

app.get('/getBalance/:userId', (req, res) => {
    const username = req.params.userId;
    const sqlGetBalance =
    `SELECT
    COALESCE(SUM(total_spent), 0) AS total_spent,
    COALESCE(SUM(total_earned), 0) AS total_earned
FROM
    (
        SELECT
            b.boughtBy AS user_id,
            COALESCE(SUM(s.sellingPrice), 0) AS total_spent,
            0 AS total_earned
        FROM
            xhoiapp.shop s JOIN xhoiapp.buying_orders b ON s.objectId = b.objectId
        WHERE
            b.boughtBy = ? 
        GROUP BY
            b.boughtBy
        UNION ALL

        SELECT
            r.rentedBy AS user_id,
            COALESCE(SUM(s.rentingPricePerDay * DATEDIFF(r.endDate, r.startDate)), 0) AS total_spent,
            0 AS total_earned
        FROM
            xhoiapp.shop s JOIN xhoiapp.renting_orders r ON s.objectId = r.objectId
        WHERE
            r.rentedBy = ?
        GROUP BY
            r.rentedBy

        UNION ALL

        SELECT
            s.userId AS user_id,
            0 AS total_spent,
            COALESCE(SUM(s.rentingPricePerDay * DATEDIFF(r.endDate, r.startDate)), 0) AS total_earned
        FROM
            xhoiapp.shop s JOIN xhoiapp.renting_orders r ON s.objectId = r.objectId       
        WHERE
            s.userId = ?
        GROUP BY
            s.userId

        UNION ALL

        SELECT
            userId AS user_id,
            0 AS total_spent,
            COALESCE(SUM(sellingPrice), 0) AS total_earned
        FROM
            xhoiapp.shop
        WHERE
            userId = ? AND status = "sold" 
        GROUP BY
            userId
        
    ) AS user_transactions 
    GROUP BY
    user_id;
`
    db.query(sqlGetBalance, [username, username, username, username], (err, result) => {
        res.send(result);
    })

})

app.post('/uploadItem/:userId', upload.single('image'), (req, res) => {
    const image = req.file.filename;
    const userId = req.params.userId;
    const sellingPrice = req.body.sellingPrice;
    const rentingPricePerDay = req.body.rentingPricePerDay;
    const title = req.body.title;
    const shortDesc = req.body.shortDesc;

    const sqlAddItem = "INSERT INTO xhoiapp.shop (userId, image, sellingPrice, rentingPricePerDay, title, shortDesc) VALUES (?, ?, ?, ?, ?, ?);"

    db.query(sqlAddItem, [userId, image, sellingPrice, rentingPricePerDay, title, shortDesc], (err, data) => {
        if (err) return res.json({ Message: "Error" });
        return res.json({ Status: "Success" });
    })
})

app.delete('/deleteItem', (req, res) => {
    const objectId = req.body.objectId;

    const sqlDeleteItem = "DELETE FROM xhoiapp.shop WHERE objectId = ?;"

    db.query(sqlDeleteItem, [objectId], (err, data) => {
        if (err) return res.json({ Message: "Error" });
        return res.json({ Status: "Success" });
    })
})

app.post('/buyItem', (req, res) => {
    const sqlBuyItem = "INSERT INTO xhoiapp.buying_orders (objectId, boughtBy, orderDate) VALUES (?, ?, CURRENT_TIMESTAMP);"
    db.query(sqlBuyItem, [req.body.objectId, req.body.userId], (err, data) => {
        if (err) return res.json("Error");
        if (data.length > 0) {
            return res.json("Bought Successfully");
        } else {
            return res.json("No")
        }
    })

})

app.post('/rentItem', (req, res) => {
    const sqlRentItem = "INSERT INTO xhoiapp.renting_orders (objectId, rentedBy, startDate, endDate, orderDate) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP);"

    db.query(sqlRentItem, [req.body.objectId, req.body.userId, req.body.formatedStartRentDay, req.body.formatedEndRentDay], (err, data) => {
        if (err) return res.json("Error");
        if (data.length > 0) {
            return res.json("Rented Successfully");
        } else {
            return res.json("No")
        }
    })

})

app.put('/updateStatus', (req, res) => {
    const sqlUdateStatusToBuy = "UPDATE xhoiapp.shop SET status = ? WHERE objectId = ?;"

    db.query(sqlUdateStatusToBuy, [req.body.newStatus, req.body.objectId], (err, data) => {
        if (err) return res.json("Error");
        if (data.length > 0) {
            return res.json("Updated Successfully");
        } else {
            return res.json("No")
        }
    })
})

app.listen(3004, () => {
    console.log("Listening...");
})