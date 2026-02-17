import { Router } from "express";
//all todo controller
import {showAllTodo,
  addTodo,
  allCompletedTodo,
  alterTodoCompletion,
  incompleteTodo,
  deleteOneTodo,
  deleteAllTodo} from "../controllers/todo.controller.js"

import {getAccessToken} from '../middleware/todo.middleware.js'

const router = Router()

// Operation	Method	Route
// Create	    POST	/todos
router.post("/todos", getAccessToken,addTodo)
// Read All	    GET	    /todos
router.get("/todos",getAccessToken,showAllTodo)
// delete One	DELETE	/todos/:id
router.delete("/todos/:id",getAccessToken,deleteOneTodo)
// Update	    PATCH	/todos/:id
router.patch("/todos/:id",getAccessToken,alterTodoCompletion)
// Delete All	DELETE	/todos
router.delete("/todos",getAccessToken,deleteAllTodo)
//Completed     GET     /todos
router.get("/todos",getAccessToken,allCompletedTodo)
//incompleted   GET     /todos
router.get("/todos",getAccessToken,incompleteTodo)



