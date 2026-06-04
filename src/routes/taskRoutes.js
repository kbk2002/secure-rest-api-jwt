const express=require("express");const db=require("../db");const auth=require("../middleware/auth");const router=express.Router();
router.get("/",(req,res)=>db.all("SELECT * FROM tasks",[],(e,r)=>res.json(r)));
router.get("/:id",(req,res)=>db.get("SELECT * FROM tasks WHERE id=?",[req.params.id],(e,r)=>res.json(r)));
router.post("/",auth,(req,res)=>{const{title,description,status}=req.body;db.run("INSERT INTO tasks(title,description,status) VALUES(?,?,?)",[title,description||'',status||'pending'],function(err){res.status(201).json({taskId:this.lastID});});});
router.put("/:id",auth,(req,res)=>{const{title,description,status}=req.body;db.run("UPDATE tasks SET title=?,description=?,status=? WHERE id=?",[title,description,status,req.params.id],()=>res.json({message:"updated"}));});
router.delete("/:id",auth,(req,res)=>{db.run("DELETE FROM tasks WHERE id=?",[req.params.id],()=>res.json({message:"deleted"}));});
module.exports=router;