import { useState } from "react";
import { UseRequestAccessDb } from "./hooks/use-request-get-tasks";
import { TasksPage } from "./components/TasksPage";
import { TaskWindow } from "./components/TaskWindow";
import { NotFound } from "./components/NotFound";
import styles from "./App.module.css";

import { Routes, Route } from "react-router-dom";

export const App = () => {
    const [refresh, setRefresh] = useState(false);
    // Я не понимаю, почему неуспешно предаётся состояние, возникает ошибка
    const { requestAddTask, tasksList } = UseRequestAccessDb(
        refresh,
        setRefresh,
    );

    return (
        <div className={styles.App}>
            <h1>TODO List</h1>
            <Routes>
                <Route
                    path="/"
                    element={
                        <TasksPage
                            requestAddTask={requestAddTask}
                            tasksList={tasksList}
                        />
                    }
                />
                <Route
                    path="task/:id"
                    element={<TaskWindow tasksList={tasksList} />}
                ></Route>
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
};
