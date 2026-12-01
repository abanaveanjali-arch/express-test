const express = require('express');
const { addForm, add, editForm, edit, deleteBlog } = require('../controller/blogController');

const b_route=express.Router()

b_route.get("/add",addForm)
b_route.post("/add",add)

b_route.get("/edit/:id",editForm)
b_route.patch("/edit/:id",edit)

b_route.delete("/delete/:id",deleteBlog)

module.exports=b_route