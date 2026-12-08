const express = require("express")
const fs = require("fs")

const app = express()
app.use(express.json())

app.post("/user", (req, res) => {
 const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
  const email = req.body.email
  const exists = users.find(u => u.email === email)
  if (exists) {
return res.json({ message: "email already exists" })
  }
  let id = 1
  if (users.length > 0) {
    id = users[users.length - 1].id + 1
  }
users.push({ id: id, name: req.body.name, age: req.body.age, email: email })
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2))
  res.json({ message: "user added successfully" })
})
app.patch("/user/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
const user = users.find(u => u.id === Number(req.params.id))
 if (!user) {
 return res.json({ message: "user id not found" })
  }
  const changed = []
  for (let key of ["name", "age", "email"]) {
    if (req.body[key] !== undefined) {
    user[key] = req.body[key]
    changed.push(key)
    }
  }
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2))
  res.json({ message: "User " + changed.join(", ") + " updated successfully" })
})

app.delete("/user{/:id}", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
  let id = req.params.id
  if (!id) {
   id = req.body.id
  }
  const index = users.findIndex(u => u.id === Number(id))
  if (index === -1) {
    return res.json({ message: "user id not found." })
  }
  users.splice(index, 1)
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2))
  res.json({ message: "user deleted" })
})
app.get("/user", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
  res.json(users)
})
app.get("/user/getByName", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
  const user = users.find(u => u.name === req.query.name)
  if (!user) {
 return res.json({ message: "user name not found." })
  }
 res.json(user)
})

app.get("/user/filter", (req, res) => {
const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
  const result = users.filter(u => u.age >= Number(req.query.minAge))
 if (result.length === 0) {
    return res.json({ message: "no user found" })
  }
  res.json(result)
})
app.get("/user/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"))
  const user = users.find(u => u.id === Number(req.params.id))
  if (!user) {
    return res.json({ message: "user not found." })
  }
  res.json(user)
})

app.listen(3000, () => {
 console.log("server is running on port 3000")
})