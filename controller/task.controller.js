

const { v4: uuidv4 } = require("uuid");
const { read_file, write_file } = require("../fs/file-manager");

// get all tasks
const getAllTasks = async (req, res) => {
    try {
        const tasks = read_file("tasks.json");
        res.status(200).json(tasks);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// get one task
const getOneTask = async (req, res) => {
    try {
        const { id } = req.params;
        const tasks = read_file("tasks.json");

        const foundedTask = tasks.find((pro) => pro.id == id);

        if (!foundedTask) {
            return res.status(404).json({
                message: "task not found"
            });
        }

        res.status(200).json(foundedTask);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// add task
const addTask = async (req, res) => {
    try {
        const { task, is_completed } = req.body;
        const tasks = read_file("tasks.json");

        tasks.push({
            id: uuidv4(),
            task,
            is_completed
        });

        write_file("tasks.json", tasks);

        res.status(201).json({
            message: "Added new task"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// update task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { task, is_completed } = req.body;
        const tasks = read_file("tasks.json");

        const foundedTask = tasks.find((pro) => pro.id == id);

        if (!foundedTask) {
            return res.status(404).json({
                message: "task not found"
            });
        }

        tasks.forEach(taskk => {
            if (taskk.id === id) {
                taskk.task = task ? task : taskk.task;
                taskk.is_completed = is_completed !== undefined ? is_completed : taskk.is_completed;
            }
        });

        write_file("tasks.json", tasks);

        res.status(200).json({
            message: "Updated task"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// delete task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const tasks = read_file("tasks.json");

        const foundedTask = tasks.find((pro) => pro.id == id);

        if (!foundedTask) {
            return res.status(404).json({
                message: "task not found"
            });
        }

        const newTasks = tasks.filter(task => task.id !== id);

        write_file("tasks.json", newTasks);

        res.status(200).json({
            message: "delete task"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// toggle status
const toggleTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const tasks = read_file("tasks.json");

        const foundedTask = tasks.find((pro) => pro.id == id);

        if (!foundedTask) {
            return res.status(404).json({
                message: "task not found"
            });
        }

        tasks.forEach(taskk => {
            if (taskk.id == id) {
                taskk.is_completed = !taskk.is_completed;
            }
        });

        write_file("tasks.json", tasks);

        res.status(200).json({
            message: "Task status toggled",
            current_status: foundedTask.is_completed
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// count completed
const countCompletedTasks = async (req, res) => {
    try {
        const tasks = read_file("tasks.json");

        const completedCount = tasks.filter(task => task.is_completed === true).length;

        res.status(200).json({
            completed_tasks: completedCount
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllTasks,
    getOneTask,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    countCompletedTasks
};