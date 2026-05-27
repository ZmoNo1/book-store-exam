import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './store';
import { addBook, updateBook, deleteBook, batchDelete } from './store/bookSlice';
import { Book } from './store/types';
import { logger } from './logger/Logger';

function App() {
  const books = useSelector((state: RootState) => state.books.list);
  const dispatch = useDispatch();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editBook, setEditBook] = useState<Book | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [form, setForm] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
  });

  const handleAdd = () => {
    const book: Book = {
      id: Date.now().toString(),
      ...form,
    };
    dispatch(addBook(book));
    logger.info(`添加书籍：${book.title}`);
    setShowAddModal(false);
    resetForm();
  };

  const handleUpdate = () => {
    if (!editBook) return;
    dispatch(updateBook({ ...editBook, ...form }));
    logger.info(`更新书籍：${editBook.title}`);
    setEditBook(null);
  };

  const resetForm = () => {
    setForm({ title: '', price: '', category: '', description: '' });
  };

  return (
    <div className="app-container">
      <h1>线上图书管理系统</h1>

      <button className="add-btn" onClick={() => setShowAddModal(true)}>
        添加书籍
      </button>

      {selectedIds.length > 0 && (
        <button
          className="batch-del-btn"
          onClick={() => {
            dispatch(batchDelete(selectedIds));
            logger.info(`批量删除：${selectedIds.length} 本`);
            setSelectedIds([]);
          }}
        >
          删除选中
        </button>
      )}

      <div style={{ marginTop: 20 }}>
        {books.map(book => (
          <div key={book.id} className="book-item">
            <input
              type="checkbox"
              checked={selectedIds.includes(book.id)}
              onChange={() => {
                setSelectedIds(prev =>
                  prev.includes(book.id)
                    ? prev.filter(id => id !== book.id)
                    : [...prev, book.id]
                );
              }}
            />
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>价格：{book.price} | 分类：{book.category}</p>
              {book.description && <p>描述：{book.description}</p>}
            </div>
            <button className="edit-btn" onClick={() => { setEditBook(book); setForm(book); }}>
              编辑
            </button>
            <button
              className="del-btn"
              onClick={() => {
                dispatch(deleteBook(book.id));
                logger.info(`删除书籍：${book.title}`);
              }}
            >
              删除
            </button>
          </div>
        ))}
      </div>

      {/* 添加弹窗 */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>新增书籍</h3>
            <div className="form-group">
              <label>书名</label>
              <input placeholder="请输入书名" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label>价格</label>
              <input placeholder="请输入价格" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="form-group">
              <label>分类</label>
              <input placeholder="请输入分类" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="form-group">
              <label>描述</label>
              <textarea placeholder="请输入描述" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="modal-buttons">
              <button className="add-btn" onClick={handleAdd}>提交</button>
              <button className="cancel-btn" onClick={() => setShowAddModal(false)}>取消</button>
            </div>
          </div>
        </div>
      )}

      {/* 编辑弹窗 */}
      {editBook && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>编辑书籍</h3>
            <div className="form-group">
              <label>书名</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label>价格</label>
              <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="form-group">
              <label>分类</label>
              <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="form-group">
              <label>描述</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="modal-buttons">
              <button className="add-btn" onClick={handleUpdate}>保存</button>
              <button className="cancel-btn" onClick={() => setEditBook(null)}>取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;