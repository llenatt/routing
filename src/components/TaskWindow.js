import { useParams, useNavigate } from "react-router-dom";
import styles from "./css/tasksWindow.module.css";
import { useState, useEffect } from "react";
import { UseRequestAccessDb } from "../hooks/use-request-get-tasks";
export const TaskWindow = ({ tasksList }) => {
    const navigate = useNavigate();
    const params = useParams();
    const product = tasksList.find(
        (task) => String(task.id) === String(params.id),
    );
    const [description, setDescription] = useState("");
    const { requestUpdateTask, requestDeleteTask } = UseRequestAccessDb();
    const handleSave = () => {
        requestUpdateTask(String(product.id), description);
    };
    const handleDelete = () => {
        requestDeleteTask(params.id);
        navigate("/");
    };
    useEffect(() => {
        if (product?.description) {
            setDescription(product.description);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [product]);

    return (
        <>
            <button className={styles.backButton} onClick={() => navigate("/")}>
                Вернуться назад
            </button>
            <div className={styles.TaskWindow}>
                <h3 className={styles.taskTitle}>Задача:</h3>
                <p className={styles.taskTitleField}>{product.task}</p>
                <h3 className={styles.taskTitle}>Описание:</h3>
                <textarea
                    className={styles.addTextBox}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>
                <div className={styles.buttonsContainer}>
                    <button
                        className={styles.deleteButton}
                        onClick={handleDelete}
                    >
                        Удалить
                    </button>
                    <div className={styles.descriptionTools}>
                        <button onClick={handleSave}>Сохранить</button>
                        <button
                            onClick={() => setDescription(product.description)}
                        >
                            Отмена
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
