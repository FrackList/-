import tkinter as tk
from tkinter import ttk, messagebox
import sqlite3
import os

# Класс базы данных
class Db:
    def __init__(self, db_name='contacts.db'):
        self.conn = sqlite3.connect(db_name)
        self.cur = self.conn.cursor()
        self.cur.execute('''
            CREATE TABLE IF NOT EXISTS staff (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                phone TEXT,
                email TEXT,
                salary INTEGER
            )
        ''')
        self.conn.commit()

    def insert_data(self, name, tel, email, salary):
        self.cur.execute('''
            INSERT INTO staff (name, phone, email, salary)
            VALUES (?, ?, ?, ?)
        ''', (name, tel, email, salary))
        self.conn.commit()

    def update_data(self, name, tel, email, salary, record_id):
        self.cur.execute('''
            UPDATE staff SET name = ?, phone = ?, email = ?, salary = ?
            WHERE id = ?
        ''', (name, tel, email, salary, record_id))
        self.conn.commit()

    def delete_data(self, record_id):
        self.cur.execute('DELETE FROM staff WHERE id = ?', (record_id,))
        self.conn.commit()

    def search_data(self, name):
        self.cur.execute('SELECT * FROM staff WHERE name LIKE ?', ('%' + name + '%',))
        return self.cur.fetchall()

    def get_all_records(self):
        self.cur.execute('SELECT * FROM staff')
        return self.cur.fetchall()

    def get_record_by_id(self, record_id):
        self.cur.execute('SELECT * FROM staff WHERE id = ?', (record_id,))
        return self.cur.fetchone()


# Главное окно
class Main(tk.Frame):
    def __init__(self, root, db):
        super().__init__(root)
        self.root = root
        self.db = db
        self.init_main()
        self.view_records()

    def init_main(self):
        # Панель инструментов
        toolbar = tk.Frame(bg='#d7d7d7', bd=2)
        toolbar.pack(side=tk.TOP, fill=tk.X)

        # Конфигурация кнопок: (имя файла, текст, команда)
        buttons_config = [
            ('./img/add.png', 'Добавить', self.open_dialog),
            ('./img/update.png', 'Изменить', self.open_edit),
            ('./img/delete.png', 'Удалить', self.delete_records),
            ('./img/search.png', 'Поиск', self.open_search),
            ('./img/refresh.png', 'Обновить', self.view_records)
        ]

        for img_path, text, command in buttons_config:
            btn = self.create_toolbar_button(toolbar, img_path, text, command)
            btn.pack(side=tk.LEFT, padx=2)

        # Таблица
        columns = ('id', 'name', 'tel', 'email', 'salary')
        self.tree = ttk.Treeview(self, columns=columns, height=20, show='headings')

        column_settings = {
            'id': {'width': 40, 'text': 'ID'},
            'name': {'width': 180, 'text': 'ФИО'},
            'tel': {'width': 140, 'text': 'Телефон'},
            'email': {'width': 180, 'text': 'E-mail'},
            'salary': {'width': 100, 'text': 'ЗП'}
        }

        for col, settings in column_settings.items():
            self.tree.column(col, width=settings['width'], anchor=tk.CENTER)
            self.tree.heading(col, text=settings['text'])

        self.tree.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

        # Скроллбар
        scroll = tk.Scrollbar(self, command=self.tree.yview)
        scroll.pack(side=tk.LEFT, fill=tk.Y)
        self.tree.configure(yscrollcommand=scroll.set)

    def create_toolbar_button(self, parent, img_path, text, command):
        """Создает кнопку с картинкой или текстом, если картинки нет."""
        try:
            if os.path.exists(img_path):
                img = tk.PhotoImage(file=img_path)
                # Сохраняем ссылку на изображение, чтобы GC не удалил её
                setattr(self, f"{os.path.basename(img_path).split('.')[0]}_img", img)
                btn = tk.Button(parent, bg='#d7d7d7', bd=0, image=img, command=command)
            else:
                btn = tk.Button(parent, bg='#d7d7d7', text=text, command=command)
        except Exception:
            btn = tk.Button(parent, bg='#d7d7d7', text=text, command=command)
        return btn

    def records(self, name, tel, email, salary):
        self.db.insert_data(name, tel, email, salary)
        self.view_records()

    def edit_records(self, name, tel, email, salary, record_id):
        self.db.update_data(name, tel, email, salary, record_id)
        self.view_records()

    def delete_records(self):
        selection = self.tree.selection()
        if not selection:
            messagebox.showwarning("Внимание", "Выберите запись для удаления")
            return

        if messagebox.askyesno("Подтверждение", "Вы уверены, что хотите удалить выбранные записи?"):
            for item in selection:
                record_id = self.tree.set(item, '#1')
                self.db.delete_data(record_id)
            self.view_records()

    def search_records(self, name):
        [self.tree.delete(i) for i in self.tree.get_children()]
        results = self.db.search_data(name)
        if not results:
            messagebox.showinfo("Результат", "Ничего не найдено")
        for row in results:
            self.tree.insert('', 'end', values=row)

    def open_dialog(self):
        ChildDialog(self.root, self)

    def open_edit(self):
        selected_item = self.tree.selection()
        if not selected_item:
            messagebox.showwarning("Внимание", "Выберите запись для редактирования")
            return
        
        # Получаем ID первой выделенной записи
        record_id = self.tree.set(selected_item[0], '#1')
        UpdateDialog(self.root, self, record_id)

    def open_search(self):
        SearchDialog(self.root, self)

    def view_records(self):
        [self.tree.delete(i) for i in self.tree.get_children()]
        for row in self.db.get_all_records():
            self.tree.insert('', 'end', values=row)


# Базовый класс для диалоговых окон
class BaseDialog(tk.Toplevel):
    def __init__(self, root, main_app, title, width=420, height=220):
        super().__init__(root)
        self.main_app = main_app
        self.title(title)
        self.geometry(f'{width}x{height}')
        self.resizable(False, False)
        self.grab_set()
        self.focus_set()
        
        # Центрирование окна относительно родителя
        self.transient(root)
        x = root.winfo_x() + (root.winfo_width() - width) // 2
        y = root.winfo_y() + (root.winfo_height() - height) // 2
        self.geometry(f"+{x}+{y}")


class ChildDialog(BaseDialog):
    def __init__(self, root, main_app):
        super().__init__(root, main_app, "Добавление нового сотрудника")
        self.init_widgets()

    def init_widgets(self):
        labels = ['ФИО', 'Телефон', 'E-mail', 'Зарплата']
        self.entries = {}

        for i, label_text in enumerate(labels):
            lbl = tk.Label(self, text=label_text)
            lbl.place(x=50, y=30 + i * 30)
            
            entry = tk.Entry(self)
            entry.place(x=200, y=30 + i * 30, width=180)
            self.entries[label_text] = entry

        btn_ok = tk.Button(self, text='Добавить', command=self.on_submit)
        btn_ok.place(x=300, y=160)

        btn_cancel = tk.Button(self, text='Закрыть', command=self.destroy)
        btn_cancel.place(x=220, y=160)

    def on_submit(self):
        name = self.entries['ФИО'].get()
        tel = self.entries['Телефон'].get()
        email = self.entries['E-mail'].get()
        salary = self.entries['Зарплата'].get()

        if not name:
            messagebox.showerror("Ошибка", "ФИО обязательно для заполнения")
            return

        self.main_app.records(name, tel, email, salary)
        self.destroy()


class UpdateDialog(ChildDialog):
    def __init__(self, root, main_app, record_id):
        self.record_id = record_id
        super().__init__(root, main_app)
        self.title("Изменение сотрудника")
        self.load_data()
        
        # Удаляем кнопку "Добавить", созданную родителем
        for widget in self.winfo_children():
            if isinstance(widget, tk.Button) and widget.cget('text') == 'Добавить':
                widget.destroy()
        
        # Создаем кнопку "Изменить"
        btn_ok = tk.Button(self, text='Изменить', command=self.on_submit)
        btn_ok.place(x=300, y=160)

    def init_widgets(self):
        # Переопределяем создание виджетов, чтобы контролировать кнопку
        labels = ['ФИО', 'Телефон', 'E-mail', 'Зарплата']
        self.entries = {}

        for i, label_text in enumerate(labels):
            lbl = tk.Label(self, text=label_text)
            lbl.place(x=50, y=30 + i * 30)
            
            entry = tk.Entry(self)
            entry.place(x=200, y=30 + i * 30, width=180)
            self.entries[label_text] = entry

        # Кнопка Изменить
        btn_ok = tk.Button(self, text='Изменить', command=self.on_submit)
        btn_ok.place(x=300, y=160)

        btn_cancel = tk.Button(self, text='Закрыть', command=self.destroy)
        btn_cancel.place(x=220, y=160)

    def load_data(self):
        row = self.main_app.db.get_record_by_id(self.record_id)
        if row:
            # row: (id, name, phone, email, salary)
            self.entries['ФИО'].insert(0, row[1])
            self.entries['Телефон'].insert(0, row[2])
            self.entries['E-mail'].insert(0, row[3])
            self.entries['Зарплата'].insert(0, str(row[4]))

    def on_submit(self):
        name = self.entries['ФИО'].get()
        tel = self.entries['Телефон'].get()
        email = self.entries['E-mail'].get()
        salary = self.entries['Зарплата'].get()

        if not name:
            messagebox.showerror("Ошибка", "ФИО обязательно для заполнения")
            return

        self.main_app.edit_records(name, tel, email, salary, self.record_id)
        self.destroy()


class SearchDialog(BaseDialog):
    def __init__(self, root, main_app):
        super().__init__(root, main_app, "Поиск сотрудника", width=300, height=120)
        self.init_widgets()

    def init_widgets(self):
        lbl = tk.Label(self, text='ФИО')
        lbl.place(x=50, y=30)

        self.entry_name = tk.Entry(self)
        self.entry_name.place(x=150, y=30, width=100)
        self.entry_name.bind('<Return>', lambda e: self.on_search())

        btn_ok = tk.Button(self, text='Найти', command=self.on_search)
        btn_ok.place(x=230, y=25) # Чуть выше для центровки

        btn_cancel = tk.Button(self, text='Закрыть', command=self.destroy)
        btn_cancel.place(x=110, y=70)

    def on_search(self):
        name = self.entry_name.get()
        self.main_app.search_records(name)
        self.destroy()


if __name__ == '__main__':
    root = tk.Tk()
    root.title('Список сотрудников компании')
    root.geometry('750x450')
    root.resizable(False, False)

    db = Db()
    app = Main(root, db)
    
    # Запуск
    root.mainloop()