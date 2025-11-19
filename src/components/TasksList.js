import { NavLink } from "react-router-dom";
import styles from "./css/tasksList.module.css";
export const TasksList = ({ tasksList }) => {
    return (
        <div className={styles.contentContainer}>
            <ul className={styles.tasksContainer}>
                {tasksList?.map(({ id, task }) => (
                    <li className={styles.taskElement} key={id}>
                        <input type="checkbox"></input>
                        <NavLink to={`task/${id}`}>{task}</NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
};
