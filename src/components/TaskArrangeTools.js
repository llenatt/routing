import styles from "./css/tools.module.css";
import { useEffect, useState } from "react";

export const TaskArrangeTools = ({ tasksList, setDisplayedTasks }) => {
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState(false);
    useEffect(() => {
        const sortChecked = sort
            ? [...tasksList].sort((a, b) => a.task.localeCompare(b.task))
            : tasksList;
        const filteredTasks = sortChecked.filter(({ task }) =>
            task.toLowerCase().includes(query.toLowerCase()),
        );
        if (sort) {
        }
        setDisplayedTasks(filteredTasks);
    }, [query, sort]);

    return (
        <div className={styles.arrangeToolsContainer}>
            <input
                placeholder="Поиск"
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                }}
            ></input>
            <button onClick={() => setSort((prev) => !prev)}>
                Сортировать
            </button>
        </div>
    );
};
