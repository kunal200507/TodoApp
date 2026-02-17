//task to perform on todos
//1 show all todo
//2 add todo
//3 show completed todo
//4 alter todo completion
//5 show active or incomplete todo
//6 delete particular todo
//7 delete all todo

import { Todo } from "../models/todo.models.js";
import apiResponce from "../utils/apiResponce.js";
import errorResponce from "../utils/errors.js";

//1 show all todo

async function showAllTodo(req, res) {
  try {
    const { userId, username } = req.userdata;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }
    
    const allTodo = await Todo.find(
      { createdBy: userId },
      { TodoName: 1, complete: 1, createdBy: 0 },
    );
    if (!allTodo) {
      console.log("allTodo not found");
      throw new errorResponce(500, "server error");
    }
    if (allTodo.length <= 0) {
      return res.status(200).json(new apiResponce(200, "user have no todo"));
    } else {
      return res.status(200).json(new apiResponce(200, "user todo", allTodo));
    }
  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

//2 add todo

// req:{
//     TodoName:"string",
//     complete:"string"
// }

async function addTodo(req, res) {
  try {
    const { userId, username } = req.userdata;
    const {TodoName, complete } = req.body;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }

    if (!TodoName) {
      throw new errorResponce(400, "TodoName is required");
    }
    if (!complete) {
      throw new errorResponce(400, "complete is required");
    }

    const todoCreationResponce = await Todo.create({
      TodoName,
      complete,
      createdBy: userId,
    });

    if (!todoCreationResponce) {
      console.log("todoCreationResponce not found");
      throw new errorResponce(500, "server error");
    }
    const todoData = await Todo.findById(todoCreationResponce._id).select(
      "-createdBy",
    );

    if (!todoData) {
      console.log("todoData not found");
      throw new errorResponce(500, "server error");
    }

    return res
      .status(200)
      .json(new apiResponce(200, "todo is added", todoData));
  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

//3 show completed todo
async function allCompletedTodo(req, res) {
  try {
    const { userId, username } = req.userdata;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }

    const completedTodo = await Todo.find(
      { complete: true, createdBy: userId },
      { TodoName: 1, complete: 1, createdBy: 0 },
    );
    if (!completedTodo) {
      console.log("completedTodo not found");
      throw new errorResponce(500, "server error");
    }
    if (completedTodo.length <= 0) {
      return res
        .status(200)
        .json(new apiResponce(200, "user have no completed todo"));
    } else {
      return res
        .status(200)
        .json(new apiResponce(200, "completed todo", allTodo));
    }
  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

//4 make todo completed

// req params todoId

async function alterTodoCompletion(req, res) {
  try {
    const { userId, username } = req.userdata;
    const todoId = req.params.id;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }
    if (!todoId) {
      throw new errorResponce(400, "Todo id is required");
    }

    const todoInstance = await Todo.findOne({
      createdBy: userId,
      _id: todoId,
    }).select("-createdBy");

    if (!todoInstance) {
      throw new errorResponce(400, "todo does not exist");
    }

    todoInstance.complete = !this.complete;

    const changedTodo = await todoInstance.save();

    if (!changedTodo) {
      console.log("changedTodo is not found");
      throw new errorResponce(500, "server error");
    }

    return res
      .status(200)
      .json(new apiResponce(200, "todo edited", changedTodo));
  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

//5 show active or incomplete todo

//req nothing

async function incompleteTodo(req, res) {
  try {
    const { userId, username } = req.userdata;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }
    
    const notCompletedTodo = await Todo.find(
      { complete: false, createdBy: userId },
      { TodoName: 1, complete: 1, createdBy: 0 },
    );
    if (!notCompletedTodo) {
      console.log("completedTodo not found");
      throw new errorResponce(500, "server error");
    }
    if (notCompletedTodo.length <= 0) {
      return res
        .status(200)
        .json(new apiResponce(200, "all todo is completed"));
    } else {
      return res
        .status(200)
        .json(new apiResponce(200, "todo that are not completed", allTodo));
    }
  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

//6 delete particular todo
//res params todoId

async function deleteOneTodo(req, res) {
  try {
    const { userId, username } = req.userdata;
    const todoId = req.params.id;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }

    if (!todoId) {
      throw new errorResponce(400, "Todo id is required");
    }

    const deleteTodoResponce = await Todo.deleteOne({
      createdBy: userId,
      _id: todoId,
    });

    if (!deleteTodoResponce) {
      throw new errorResponce(400, "todo does not exist");
    }

    return res.status(200).json(new apiResponce(200, "todo Deleted",deleteTodoResponce));
  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

//7 delete all todo

//req nothing

async function deleteAllTodo(req, res) {
  try {
    const { userId, username } = req.userdata;
    if (!userId) {
      console.log("userId not found");
      throw new errorResponce(500, "server error");
    }

    const allDeleteTodo = await Todo.deleteMany({
      createdBy: userId,
    });

    if (!allDeleteTodo) {
      console.log("allDeleteTodo not found");
      throw new errorResponce(500, "server error");
    }

    return res.status(200).json(new apiResponce(200, "todo Deleted",allDeleteTodo));

  } catch (error) {
    return res.status(error.code || 500).json({
      success: "false",
      message: error.message,
    });
  }
}

export {
  showAllTodo,
  addTodo,
  allCompletedTodo,
  alterTodoCompletion,
  incompleteTodo,
  deleteOneTodo,
  deleteAllTodo
};
