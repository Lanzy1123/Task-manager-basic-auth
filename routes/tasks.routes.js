const exp = require("express");
const router = exp.Router()
const {body,validationResult} = require("express-validator");
const {getTasks,getTask,createTask,updateTask,deleteTask} = require("../controllers/tasks.controllers.js")

const vad = [
body('title').trim()
.isLength({min:4})
.withMessage('Title must be atleast 4 characters'),
body('description').trim()
.isLength({min:4})
.withMessage("Description must be atleast 4 character")
];

router.get("/",getTasks);
router.get("/:id",getTask);
router.post("/",vad,createTask);
router.put("/:id",vad,updateTask);
router.delete("/:id",deleteTask);

module.exports = router;
