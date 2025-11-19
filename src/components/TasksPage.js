import { TasksList } from "./TasksList";
import { Tools } from "./Tools";

import { useState, useEffect } from "react";
export const TasksPage = ({ requestAddTask, tasksList }) => {
    const [newTask, setNewTask] = useState("");
    const [displayedTasks, setDisplayedTasks] = useState([]);

    useEffect(() => {
        setDisplayedTasks(tasksList);
    }, [tasksList]);

    return (
        <>
            <Tools
                setDisplayedTasks={setDisplayedTasks}
                tasksList={tasksList}
                newTask={newTask}
                setNewTask={setNewTask}
                requestAddTask={requestAddTask}
            />
            <TasksList tasksList={displayedTasks} />
        </>
    );
};
