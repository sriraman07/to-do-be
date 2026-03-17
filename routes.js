const express=require('express')
const userController=require("./controllers/UserController")

const router=express.Router()

router.post("/createlist",userController.createUser)
router.get('/getlist',userController.getUsers)
router.put('/:id/editlist',userController.editUser)
router.delete("/:id/deletelist",userController.deleteUser)




module.exports=router