import { useEffect, useState } from "react";

export const UseRequestAccessDb = (refresh, setRefresh) => {
    const [tasksList, setTasksList] = useState([]);

    const DB_URL = "http://localhost:3004/tasks";
    useEffect(() => {
        fetch(DB_URL)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Ошибка");
                }
                return response.json();
            })
            .then((data) => {
                setTasksList(data);
            })
            .catch((error) => console.log(error));
    }, [refresh]);

    const requestAddTask = (newTask) => {
        fetch(DB_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json;charset=utf-8 " },
            body: JSON.stringify({
                id: `${Date.now()}`,
                task: newTask,
                description: "",
            }),
        }).then((res) => {
            if (res.ok) {
                setRefresh((prev) => !prev);
            }
        });
    };

    const requestUpdateTask = (id, description) => {
        console.log(id);
        fetch(`${DB_URL}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json;charset=utf-8 " },
            body: JSON.stringify({
                description: description,
            }),
        }).then((res) => {
            if (res.ok) {
                setRefresh((prev) => !prev);
            }
        });
    };

    const requestDeleteTask = (id) => {
        fetch(`${DB_URL}/${id}`, {
            method: "DELETE",
        }).then((res) => {
            if (res.ok) {
                setRefresh((prev) => !prev);
            }
        });
    };

    return { tasksList, requestAddTask, requestUpdateTask, requestDeleteTask };
};
