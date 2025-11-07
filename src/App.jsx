import React, { useState } from 'react';
import { Plus, GripVertical, Edit3, Trash2, X, Calendar, User, CheckCircle, Circle, Flag } from 'lucide-react';

const App = () => {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: 'To Do',
      tasks: [
        { id: 1, title: 'Research competitor products', description: 'Analyze key features and pricing', dueDate: '2025-11-10', priority: 'high', assignee: 'Alex Johnson', completed: false },
        { id: 2, title: 'Create wireframes', description: 'Design initial UI layouts', dueDate: '2025-11-12', priority: 'medium', assignee: 'Sarah Miller', completed: false }
      ]
    },
    {
      id: 2,
      title: 'In Progress',
      tasks: [
        { id: 3, title: 'Develop authentication system', description: 'Implement login and signup functionality', dueDate: '2025-11-08', priority: 'high', assignee: 'Michael Chen', completed: false },
        { id: 4, title: 'Setup CI/CD pipeline', description: 'Configure automated deployment', dueDate: '2025-11-09', priority: 'medium', assignee: 'Emma Davis', completed: false }
      ]
    },
    {
      id: 3,
      title: 'Review',
      tasks: [
        { id: 5, title: 'Code review for dashboard', description: 'Review dashboard component code', dueDate: '2025-11-07', priority: 'low', assignee: 'David Wilson', completed: false }
      ]
    },
    {
      id: 4,
      title: 'Done',
      tasks: [
        { id: 6, title: 'Project planning', description: 'Initial project planning and requirements', dueDate: '2025-11-05', priority: 'medium', assignee: 'Lisa Brown', completed: true }
      ]
    }
  ]);

  const [draggedTask, setDraggedTask] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);
  const [newTask, setNewTask] = useState({ title: '', description: '', dueDate: '', priority: 'medium', assignee: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [editingBoard, setEditingBoard] = useState(null);
  const [showAddBoard, setShowAddBoard] = useState(false);
  const [newBoardTitle, setNewBoardTitle] = useState('');

  const handleDragStart = (e, task, boardId) => {
    setDraggedTask(task);
    setDraggedFrom(boardId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetBoardId) => {
    e.preventDefault();
    if (!draggedTask || draggedFrom === targetBoardId) return;

    const updatedBoards = boards.map(board => {
      if (board.id === draggedFrom) {
        return {
          ...board,
          tasks: board.tasks.filter(task => task.id !== draggedTask.id)
        };
      }
      if (board.id === targetBoardId) {
        return {
          ...board,
          tasks: [...board.tasks, draggedTask]
        };
      }
      return board;
    });

    setBoards(updatedBoards);
    setDraggedTask(null);
    setDraggedFrom(null);
  };

  const addTask = (boardId) => {
    if (!newTask.title.trim()) return;
    
    const task = {
      id: Date.now(),
      ...newTask,
      completed: false
    };

    setBoards(boards.map(board => 
      board.id === boardId 
        ? { ...board, tasks: [...board.tasks, task] }
        : board
    ));
    
    setNewTask({ title: '', description: '', dueDate: '', priority: 'medium', assignee: '' });
  };

  const deleteTask = (boardId, taskId) => {
    setBoards(boards.map(board => 
      board.id === boardId 
        ? { ...board, tasks: board.tasks.filter(task => task.id !== taskId) }
        : board
    ));
  };

  const updateTask = (boardId, taskId, updatedTask) => {
    setBoards(boards.map(board => 
      board.id === boardId 
        ? { 
            ...board, 
            tasks: board.tasks.map(task => 
              task.id === taskId ? { ...task, ...updatedTask } : task
            )
          }
        : board
    ));
    setEditingTask(null);
  };

  const addBoard = () => {
    if (!newBoardTitle.trim()) return;
    
    const newBoard = {
      id: Date.now(),
      title: newBoardTitle,
      tasks: []
    };

    setBoards([...boards, newBoard]);
    setNewBoardTitle('');
    setShowAddBoard(false);
  };

  const updateBoardTitle = (boardId, newTitle) => {
    setBoards(boards.map(board => 
      board.id === boardId 
        ? { ...board, title: newTitle }
        : board
    ));
    setEditingBoard(null);
  };

  const deleteBoard = (boardId) => {
    if (boards.length <= 1) return;
    setBoards(boards.filter(board => board.id !== boardId));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">TaskFlow</h1>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            + New Board
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Tasks</p>
                <p className="text-2xl font-bold text-gray-900">
                  {boards.reduce((sum, board) => sum + board.tasks.length, 0)}
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">
                  {boards.reduce((sum, board) => 
                    sum + board.tasks.filter(task => task.completed).length, 0
                  )}
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {boards.reduce((sum, board) => 
                    sum + board.tasks.filter(task => !task.completed).length, 0
                  )}
                </p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Circle className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Boards</p>
                <p className="text-2xl font-bold text-purple-600">{boards.length}</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Flag className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Boards Container */}
        <div className="flex space-x-6 overflow-x-auto pb-6">
          {boards.map((board) => (
            <div
              key={board.id}
              className="shrink-0 w-80 bg-gray-100 rounded-lg p-4"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, board.id)}
            >
              {/* Board Header */}
              <div className="flex items-center justify-between mb-4">
                {editingBoard === board.id ? (
                  <input
                    type="text"
                    defaultValue={board.title}
                    className="flex-1 bg-white border border-gray-300 rounded px-3 py-1 text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onBlur={(e) => updateBoardTitle(board.id, e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && updateBoardTitle(board.id, e.target.value)}
                    autoFocus
                  />
                ) : (
                  <h2 className="text-lg font-semibold text-gray-800">{board.title}</h2>
                )}
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setEditingBoard(board.id)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <Edit3 className="w-4 h-4 text-gray-600" />
                  </button>
                  {boards.length > 1 && (
                    <button
                      onClick={() => deleteBoard(board.id)}
                      className="p-1 hover:bg-red-100 rounded text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Add Task Form */}
              <div className="mb-4 p-3 bg-white rounded border border-gray-200">
                <input
                  type="text"
                  placeholder="Add a task..."
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="w-full text-sm border-none focus:outline-none mb-2"
                  onKeyPress={(e) => e.key === 'Enter' && addTask(board.id)}
                />
                {newTask.title && (
                  <div className="space-y-2">
                    <textarea
                      placeholder="Description..."
                      value={newTask.description}
                      onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                      className="w-full text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="2"
                    />
                    <div className="flex space-x-2">
                      <select
                        value={newTask.priority}
                        onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                        className="flex-1 text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>
                      <input
                        type="date"
                        value={newTask.dueDate}
                        onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                        className="flex-1 text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Assignee..."
                      value={newTask.assignee}
                      onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                      className="w-full text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={() => addTask(board.id)}
                        className="flex-1 bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600 transition-colors"
                      >
                        Add Task
                      </button>
                      <button
                        onClick={() => setNewTask({ title: '', description: '', dueDate: '', priority: 'medium', assignee: '' })}
                        className="px-2 py-1 text-gray-500 hover:text-gray-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Tasks */}
              <div className="space-y-3">
                {board.tasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task, board.id)}
                    className={`bg-white rounded-lg border shadow-sm cursor-move transition-all duration-200 hover:shadow-md ${
                      task.completed ? 'opacity-75' : ''
                    }`}
                  >
                    <div className="p-4">
                      {editingTask === task.id ? (
                        <div className="space-y-3">
                          <input
                            type="text"
                            defaultValue={task.title}
                            className="w-full font-medium border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onBlur={(e) => updateTask(board.id, task.id, { title: e.target.value })}
                            onKeyPress={(e) => e.key === 'Enter' && updateTask(board.id, task.id, { title: e.target.value })}
                          />
                          <textarea
                            defaultValue={task.description}
                            className="w-full text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows="2"
                            onBlur={(e) => updateTask(board.id, task.id, { description: e.target.value })}
                          />
                          <div className="flex space-x-2">
                            <select
                              defaultValue={task.priority}
                              className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                              onBlur={(e) => updateTask(board.id, task.id, { priority: e.target.value })}
                            >
                              <option value="low">Low</option>
                              <option value="medium">Medium</option>
                              <option value="high">High</option>
                            </select>
                            <input
                              type="date"
                              defaultValue={task.dueDate}
                              className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                              onBlur={(e) => updateTask(board.id, task.id, { dueDate: e.target.value })}
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => updateTask(board.id, task.id, { completed: !task.completed })}
                                className="shrink-0"
                              >
                                {task.completed ? (
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                ) : (
                                  <Circle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                                )}
                              </button>
                              <span className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                {task.title}
                              </span>
                            </div>
                            <button
                              onClick={() => setEditingTask(task.id)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Edit3 className="w-4 h-4 text-gray-500" />
                            </button>
                          </div>
                          
                          {task.description && (
                            <p className="text-xs text-gray-600 mb-3">{task.description}</p>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}></div>
                              <span className="text-xs text-gray-500 capitalize">{task.priority}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              {task.dueDate && (
                                <div className="flex items-center space-x-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                                </div>
                              )}
                              {task.assignee && (
                                <div className="flex items-center space-x-1">
                                  <User className="w-3 h-3" />
                                  <span>{task.assignee}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    
                    {!editingTask && (
                      <div className="px-4 pb-3">
                        <button
                          onClick={() => deleteTask(board.id, task.id)}
                          className="flex items-center space-x-1 text-xs text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Add New Board */}
          {showAddBoard ? (
            <div className="shrink-0 w-80 bg-gray-100 rounded-lg p-4">
              <input
                type="text"
                placeholder="Enter board title..."
                value={newBoardTitle}
                onChange={(e) => setNewBoardTitle(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && addBoard()}
              />
              <div className="flex space-x-2">
                <button
                  onClick={addBoard}
                  className="flex-1 bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  Add Board
                </button>
                <button
                  onClick={() => {
                    setShowAddBoard(false);
                    setNewBoardTitle('');
                  }}
                  className="px-3 py-2 text-gray-500 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowAddBoard(true)}
              className="shrink-0 w-80 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add another board
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
