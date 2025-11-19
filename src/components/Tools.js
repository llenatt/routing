import { useState } from "react";
import styles from "./css/tools.module.css";
import { TaskArrangeTools } from "./TaskArrangeTools.js";
export const Tools = ({
    newTask,
    setNewTask,
    requestAddTask,
    tasksList,
    setDisplayedTasks,
}) => {
    const [empty, setEmpty] = useState(false);
    const handleTaskCreate = (e) => {
        e.preventDefault();
        if (newTask === "") {
            setEmpty(true);
        } else {
            setEmpty(false);
            requestAddTask(newTask);
            setNewTask("");
        }
    };
    return (
        <div className={styles.toolsContainer}>
            <form onSubmit={(e) => handleTaskCreate(e)}>
                <input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                ></input>
                <button>Добавить задачу</button>
            </form>
            {empty && <div>Введите название задачи!</div>}
            <TaskArrangeTools
                tasksList={tasksList}
                setDisplayedTasks={setDisplayedTasks}
            />
        </div>
    );
};
