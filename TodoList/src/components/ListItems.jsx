import NavbarComp from "./NavbarComp"
import { useState , useEffect } from "react"
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";

const ListItems = () => {
    const [inputvalue, setInputvalue] = useState("")
    const [ListTodos, setListTodos] = useState([])
    const [showFinished, setshowFinished] = useState(true)

    // Load from localStorage on mount
    useEffect(() => {
        console.log("Loading from localStorage...");
        const todoString = localStorage.getItem("todos");
        if (todoString) {
            try {
                const todos = JSON.parse(todoString);
                console.log("Loaded todos:", todos);
                setListTodos(todos);
            } catch (error) {
                console.error("Error parsing todos from localStorage:", error);
            }
        } else {
            console.log("No todos found in localStorage.");
        }
    }, [])

    function HandleInput(e) {
        setInputvalue(e.target.value)
    }


        function ToogleShowFinished(e) {
            setshowFinished(!showFinished)
    }

    function AddTodosInList() {
        const id = Math.floor(Math.random() * 1000000);
        setListTodos(prevTodos => {
            const newTodos = [...prevTodos, { id, inputvalue, isCompleted: false }];
            localStorage.setItem("todos", JSON.stringify(newTodos));
            return newTodos;
        });
        setInputvalue("")
    }

    function HandleDelete(id) {
        const isConfirmed = window.confirm('Are you sure you want to delete this item?');
        if (isConfirmed) {
            console.log("Deleting todo with id:", id);
            setListTodos(prevTodos => {
                const newTodos = prevTodos.filter(items => items.id !== id);
                localStorage.setItem("todos", JSON.stringify(newTodos));
                return newTodos;
            });
        }
    }

    function HandldeEdit(id) {
        const EditItem = ListTodos.find(items => items.id === id)
        console.log("Editing todo:", EditItem);
        setInputvalue(EditItem.inputvalue)
        setListTodos(prevTodos => {
            const newTodos = prevTodos.filter(items => items.id !== id);
            localStorage.setItem("todos", JSON.stringify(newTodos));
            return newTodos;
        });
    }

    function toggleComplete(id) {
        console.log("Toggling completion for id:", id);
        setListTodos(prevTodos => {
            const newTodos = prevTodos.map(item => 
                item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
            );
            localStorage.setItem("todos", JSON.stringify(newTodos));
            return newTodos;
        });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">

            
            {/* Main Content */}
            <div className="flex items-center justify-center p-4 pt-8">
                <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl p-6 md:p-8">
                    {/* Input Section */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <input 
                            type="text" 
                            onChange={HandleInput} 
                            value={inputvalue} 
                            placeholder="Enter your task" 
                            className="flex-1 px-4 py-3 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm" 
                        />
                        <button 
                            disabled={inputvalue.length <= 3} 
                            onClick={AddTodosInList} 
                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 hover:shadow-lg disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
                        >
                            Add Todo
                        </button>
                    </div>

                    <div className="my-3 flex items-center">
                        <input type="checkbox" onChange={ToogleShowFinished} name="" id="" className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200"  checked={showFinished}  /><span className="text-xl px-3">show Finished</span>
                    </div>

                    <h2 className="text-2xl font-semibold text-gray-700 mb-6">Your Todos</h2>

                    <div className="space-y-4">
                        {ListTodos.length === 0 && (
                            <div className="text-center py-12">
                                <p className="text-xl text-gray-500 font-medium">No todos to display!</p>
                                <p className="text-gray-400 mt-2">Add a task above to get started.</p>
                            </div>
                        )}

                        {ListTodos
                        .filter(item => showFinished || !item.isCompleted)
                        .map(items => (
                            <div key={items.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div className="flex items-center gap-3 flex-1">
                                        <input 
                                            type="checkbox" 
                                            checked={items.isCompleted} 
                                            onChange={() => toggleComplete(items.id)} 
                                            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200" 
                                        />
                                        <span className={`text-lg ${items.isCompleted ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                            {items.inputvalue}
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => HandldeEdit(items.id)} 
                                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-sm font-medium rounded-lg hover:from-yellow-600 hover:to-yellow-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-110"
                                        >
                                          <FaEdit />
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => HandleDelete(items.id)} 
                                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-medium rounded-lg hover:from-red-600 hover:to-red-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-110"
                                        >
                                           <AiFillDelete/>
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ListItems