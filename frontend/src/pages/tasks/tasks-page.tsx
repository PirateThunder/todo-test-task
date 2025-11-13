import { useState } from "react";
import { Modal } from "../../components/modal";
import type { TaskType } from "../../types/task";
import { observer } from "mobx-react-lite";
import { tasksStore } from "../../store/tasks-store";
import { isValidEmail } from "../../utils/is-email";


const TasksPage = observer(() => {

  const [isCreateModal, setIsCreateModal] = useState(false);
  const [isPatchModal, setIsPatchModal] = useState(false);
  const [patchModalTaskId, setPatchModalTaskId] = useState<number>(-1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');

  function handleModalCreateTask() {
    if (!name || !email || !text) {
      alert('Заполните все поля')
      return
    }

    if (!isValidEmail(email)) {
      alert('Некорректный email')
      return
    }

    try {
      tasksStore.createTask(name, email, text)
      alert('Задача создана')
    } catch (e) {
      console.error('Ошибка:', e);
    } finally {
      setIsCreateModal(false)
      clearFields()
    }
  }

  function handleModalPatchTask() {
    if (!name || !email || !text) {
      alert('Заполните все поля')
      return
    }

    if (!isValidEmail(email)) {
      alert('Некорректный email')
      return
    }

    try {
      tasksStore.patchTask(localStorage.getItem('token') || '', patchModalTaskId, name, email, text)
      alert('Задача отредактирована')
    } catch (e) {
      console.error('Ошибка:', e);
    } finally {
      setIsPatchModal(false)
      setName('')
      setEmail('')
      setText('')
    }
  }     

  function handleModalOpenCreateTask() {
    setIsCreateModal(true)
    clearFields()
  }

  function handleModalOpenPatchTask(task: TaskType) {
    setIsPatchModal(true)
    setPatchModalTaskId(task.id)
    setName(task.name)
    setEmail(task.email)
    setText(task.text)
  }

  function clearFields() {
    setName('')
    setEmail('')
    setText('')
  }

  return (
    <div className="page-container">
      <h1>Задачи</h1>
      <button
        onClick={() => {
          handleModalOpenCreateTask()
        }}
      >
        Создать задачу
      </button>
      <br />
      <br />
      <div className="tasks-list">
        {tasksStore.tasks.map((task: TaskType) => (
          <div key={task.id} className="card">
            <h3 className="task-title">{task.name} ({task.email})</h3>
            <div className="is-edited-by-admin">
              {task.editedByAdmin && <span>Отредактировано администратором</span>}
            </div>
            <div className="row-list">
              <input type="checkbox" disabled={!localStorage.getItem('token')} checked={task.completed} onClick={() => tasksStore.toggleTask(localStorage.getItem('token') || '', task.id)}/>
              <button onClick={() => {
                handleModalOpenPatchTask(task)
              }}>Редактировать</button>
              <button onClick={() => tasksStore.deleteTask(task.id)}>Удалить</button>
            </div>
            <p className="task-text">{task.text}</p>
          </div>
        ))}
      </div>

      <div>
        <span>Сортировать по: </span>
        <select onChange={(e) => tasksStore.setSort(e.target.value)} title="Сортировать по">
          <option value='name'>Имя</option>
          <option value='email'>Почта</option>
          <option value='completed'>Статус</option>
        </select>
        <br />
        <span>Порядок: </span>
        <select onChange={(e) => tasksStore.setOrder(e.target.value)} title="Порядок:">
          <option value='asc'>Возрастающий</option>
          <option value='desc'>Убывающий</option>
        </select>
        <div>
          {Array.from({ length: Math.ceil(tasksStore.totalCount / tasksStore.limit) }, (_, i) => i + 1).map(pageNum => (
            <button key={pageNum} onClick={() => {
              tasksStore.setPage(pageNum) 
            }}>{pageNum}</button>
          ))}
        </div>
      </div>

      <Modal isOpen={isCreateModal} setIsOpen={setIsCreateModal}>
        <h2>Создание задачи</h2>
        <div className="column-list">
          <input placeholder="Имя" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <textarea placeholder="Текст" value={text} onChange={e => setText(e.target.value)} />
          <button onClick={handleModalCreateTask}>Создать</button>
        </div>
      </Modal>

      <Modal isOpen={isPatchModal} setIsOpen={setIsPatchModal}>
        <h2>Редактирование задачи</h2>
        <div className="column-list">
          <input placeholder="Имя" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          {localStorage.getItem('token') && <textarea placeholder="Текст" value={text} onChange={e => setText(e.target.value)} />}
          <button onClick={handleModalPatchTask}>Редактировать</button>
        </div>
      </Modal>
    </div>
  );
})

export { TasksPage }